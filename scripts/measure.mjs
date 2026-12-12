// Mede o desempenho das páginas do projeto de forma repetível.
//
// O que ele faz, nesta ordem:
//   1. `vite build` (garante que você mede o código atual, não um build velho)
//   2. sobe um `vite preview` próprio numa porta separada (4180)
//   3. para cada página: roda o Lighthouse N vezes (mobile, com lentidão REAL de CPU e rede)
//   4. para cada página: mede o JS no carregamento e depois de rolar até o fim e passar o
//      mouse nos elementos interativos (é aí que ilhas com `wake: 'visible'` carregam)
//   5. imprime uma tabela com as medianas e salva tudo em results/
//
// Uso:
//   bun run measure                      (rótulo = nome do branch atual)
//   bun run measure -- --label sveltekit --runs 5 --pages /,/big
//   bun run measure -- --skip-build      (mede o build que já existe)

import { spawn, execSync } from 'node:child_process';
import { mkdirSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { chromium } from 'playwright';

// ---------- argumentos ----------
const args = process.argv.slice(2);
const arg = (name, fallback) => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
};
const flag = (name) => args.includes(`--${name}`);

const RUNS = Number(arg('runs', 5));
const PAGES = arg('pages', '/,/big').split(',');
const PORT = Number(arg('port', 4180));
const BASE = `http://localhost:${PORT}`;
const LABEL = arg('label', currentBranch());
const SKIP_BUILD = flag('skip-build');

function currentBranch() {
	try {
		return execSync('git branch --show-current', { encoding: 'utf8' }).trim() || 'sem-branch';
	} catch {
		return 'sem-branch';
	}
}

// ---------- utilidades ----------
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;
const ms = (v) => `${Math.round(v)} ms`;
const median = (xs) => {
	const s = [...xs].sort((a, b) => a - b);
	const m = Math.floor(s.length / 2);
	return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

function run(cmd) {
	console.log(`$ ${cmd}`);
	execSync(cmd, { stdio: 'inherit' });
}

async function waitForServer(url, timeoutMs = 30000) {
	const start = Date.now();
	while (Date.now() - start < timeoutMs) {
		try {
			const r = await fetch(url);
			if (r.ok) return;
		} catch {
			/* ainda subindo */
		}
		await sleep(300);
	}
	throw new Error(`O servidor não respondeu em ${url} depois de ${timeoutMs / 1000}s`);
}

function killTree(child) {
	if (!child?.pid) return;
	try {
		if (process.platform === 'win32') execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' });
		else process.kill(-child.pid, 'SIGTERM');
	} catch {
		/* já terminou */
	}
}

// ---------- 1. Lighthouse ----------
// throttlingMethod 'devtools' aplica a lentidão de verdade (CPU 4x, rede 4G lenta)
// em vez de só estimar. No localhost, o modo padrão (simulado) quase sempre dá 100.
const lhConfig = {
	extends: 'lighthouse:default',
	settings: {
		onlyCategories: ['performance'],
		formFactor: 'mobile',
		throttlingMethod: 'devtools'
	}
};

async function lighthouseOnce(url) {
	const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new'] });
	try {
		const result = await lighthouse(url, { port: chrome.port, output: 'json', logLevel: 'error' }, lhConfig);
		const lhr = result.lhr;
		const a = lhr.audits;
		const scripts = (a['network-requests']?.details?.items ?? []).filter((r) => r.resourceType === 'Script');
		return {
			score: Math.round((lhr.categories.performance.score ?? 0) * 100),
			fcp: a['first-contentful-paint'].numericValue,
			lcp: a['largest-contentful-paint'].numericValue,
			tbt: a['total-blocking-time'].numericValue,
			cls: a['cumulative-layout-shift'].numericValue,
			scripting: a['bootup-time'].numericValue, // tempo total executando JS
			jsFiles: scripts.length,
			jsTransfer: scripts.reduce((s, r) => s + (r.transferSize ?? 0), 0),
			jsResource: scripts.reduce((s, r) => s + (r.resourceSize ?? 0), 0)
		};
	} finally {
		try {
			await chrome.kill();
		} catch {
			/* no Windows às vezes falha ao apagar a pasta temporária; pode ignorar */
		}
	}
}

// ---------- 2. JS depois de rolar ----------
async function jsTotals(page) {
	return page.evaluate(() => {
		const js = performance
			.getEntriesByType('resource')
			.filter((e) => new URL(e.name).pathname.endsWith('.js'));
		return {
			files: js.length,
			transfer: js.reduce((s, e) => s + e.encodedBodySize, 0),
			resource: js.reduce((s, e) => s + e.decodedBodySize, 0)
		};
	});
}

async function jsAfterScroll(browser, url) {
	// Contexto novo = cache vazio. Viewport de celular, como no Lighthouse.
	const context = await browser.newContext({ viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true });
	const page = await context.newPage();
	await page.goto(url, { waitUntil: 'networkidle' });
	const onLoad = await jsTotals(page);

	// Rola devagar até o fim, para cada seção entrar na tela.
	await page.evaluate(async () => {
		for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
			window.scrollTo(0, y);
			await new Promise((r) => setTimeout(r, 150));
		}
		window.scrollTo(0, document.body.scrollHeight);
	});
	// Passa o mouse e foca nos elementos interativos (acorda ilhas de `wake: 'interaction'`)
	// sem clicar, para não mudar o estado da página.
	for (const el of await page.locator('button:visible, input:visible').all()) {
		await el.hover({ timeout: 1000 }).catch(() => {});
		await el.focus({ timeout: 1000 }).catch(() => {});
	}
	await page.waitForLoadState('networkidle');
	await sleep(500);
	const afterScroll = await jsTotals(page);
	await context.close();
	return { onLoad, afterScroll };
}

// ---------- principal ----------
async function main() {
	console.log(`\nMedindo "${LABEL}" — páginas ${PAGES.join(', ')} — ${RUNS} execuções cada\n`);

	if (!SKIP_BUILD) run('npx vite build --logLevel warn');

	const server = spawn(`npx vite preview --port ${PORT} --strictPort --bypass-lock`, {
		shell: true,
		stdio: 'ignore',
		detached: process.platform !== 'win32'
	});
	process.on('exit', () => killTree(server));

	const report = { label: LABEL, date: new Date().toISOString(), runs: RUNS, pages: {} };

	try {
		await waitForServer(BASE);

		const browser = await chromium.launch({ channel: 'chrome', headless: true });

		for (const path of PAGES) {
			const url = BASE + path;
			const lh = [];
			for (let i = 1; i <= RUNS; i++) {
				process.stdout.write(`  ${path}  Lighthouse ${i}/${RUNS}… `);
				const r = await lighthouseOnce(url);
				lh.push(r);
				console.log(`score ${r.score}  LCP ${ms(r.lcp)}  TBT ${ms(r.tbt)}`);
			}
			process.stdout.write(`  ${path}  JS após rolar… `);
			const scroll = await jsAfterScroll(browser, url);
			console.log(`${kb(scroll.onLoad.transfer)} → ${kb(scroll.afterScroll.transfer)}`);

			report.pages[path] = {
				lighthouseRuns: lh,
				median: {
					score: median(lh.map((r) => r.score)),
					fcp: median(lh.map((r) => r.fcp)),
					lcp: median(lh.map((r) => r.lcp)),
					tbt: median(lh.map((r) => r.tbt)),
					cls: median(lh.map((r) => r.cls)),
					scripting: median(lh.map((r) => r.scripting))
				},
				tbtRange: [Math.min(...lh.map((r) => r.tbt)), Math.max(...lh.map((r) => r.tbt))],
				js: scroll
			};
		}
		await browser.close();
	} finally {
		killTree(server);
	}

	// ---------- saída ----------
	const header =
		'| Versão | Página | Score | LCP | TBT (mín–máx) | Scripting | JS load (transf.) | JS load (real) | JS após rolar (transf.) | JS após rolar (real) |\n' +
		'|---|---|---|---|---|---|---|---|---|---|';
	const rows = Object.entries(report.pages).map(([path, p]) => {
		const m = p.median;
		return `| ${LABEL} | \`${path}\` | ${m.score} | ${ms(m.lcp)} | ${ms(m.tbt)} (${Math.round(p.tbtRange[0])}–${Math.round(p.tbtRange[1])}) | ${ms(m.scripting)} | ${kb(p.js.onLoad.transfer)} | ${kb(p.js.onLoad.resource)} | ${kb(p.js.afterScroll.transfer)} | ${kb(p.js.afterScroll.resource)} |`;
	});

	console.log(`\nMedianas de ${RUNS} execuções (Lighthouse mobile, CPU 4x + 4G lento reais):\n`);
	console.log(header);
	console.log(rows.join('\n'));

	mkdirSync('results', { recursive: true });
	const stamp = report.date.slice(0, 16).replace(/[-:T]/g, '');
	const jsonPath = `results/${LABEL}-${stamp}.json`;
	writeFileSync(jsonPath, JSON.stringify(report, null, 2));

	const summary = 'results/RESULTS.md';
	if (!existsSync(summary)) {
		writeFileSync(
			summary,
			`# Resultados\n\nCada linha é a mediana de várias execuções. Gerado por \`bun run measure\`.\n\n${header}\n`
		);
	}
	appendFileSync(summary, rows.join('\n') + '\n');

	console.log(`\nDetalhes de cada execução: ${jsonPath}`);
	console.log(`Tabela acumulada: ${summary}\n`);
	process.exit(0);
}

main().catch((err) => {
	console.error('\nErro na medição:', err);
	process.exit(1);
});
