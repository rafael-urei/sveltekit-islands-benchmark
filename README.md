# landing-test: SvelteKit vs. ogygia (islands)

Um experimento para responder: **quando vale a pena usar islands architecture no SvelteKit?**

A mesma landing page de um app fictício de notas ("Tidepool") é medida em duas versões:

| Branch | Versão |
|---|---|
| `main` | SvelteKit padrão (a página inteira é hidratada no navegador) |
| `ogygia` | Mesmo código, com [ogygia](https://ogygiajs.dev): HTML estático + só os componentes interativos carregam JS |

E em duas páginas:

| Página | Conteúdo |
|---|---|
| `/` | Landing pequena: hero, 3 features, preço, FAQ, cadastro |
| `/big` | Landing longa: + logos, números, busca interativa, tabela, 20 depoimentos, blog, changelog, 10 FAQs |

As partes interativas (as futuras "ilhas") são: menu mobile, seletor de preço, demo de busca e formulário de cadastro.

## Como rodar

```sh
bun install
bun run dev        # desenvolvimento
bun run build      # build de produção
bun run preview    # serve o build em http://localhost:4173
```

## Como medir

```sh
bun run measure
```

O script ([scripts/measure.mjs](scripts/measure.mjs)):

1. Faz o build de produção (mede sempre o código atual).
2. Sobe um servidor de preview próprio na porta 4180 (não conflita com o seu na 4173).
3. Roda o Lighthouse **5 vezes por página**, em modo mobile e com **lentidão real** (CPU 4x mais lenta e rede 4G lenta). Sem isso, no localhost tudo dá 100.
4. Abre cada página num Chrome limpo, mede o JS no carregamento, rola até o fim, passa o mouse nos botões e campos e mede de novo. É aí que as ilhas com `wake: 'visible'` carregam.
5. Imprime a tabela com as **medianas** e salva:
   - `results/<versão>-<data>.json`: cada execução, em detalhe
   - `results/RESULTS.md`: tabela acumulada, uma linha por página e versão

Opções:

```sh
bun run measure -- --label ogygia     # nome da versão (padrão: nome do branch)
bun run measure -- --runs 7           # mais execuções = mediana mais estável
bun run measure -- --pages /big       # só uma página
bun run measure -- --skip-build       # usa o build que já existe
```

### O que cada coluna significa

| Coluna | O que é | Por que importa |
|---|---|---|
| **Score** | Nota de desempenho do Lighthouse | Resumo, mas satura perto de 100 |
| **LCP** | Quando o maior conteúdo aparece | Velocidade percebida |
| **TBT** | Tempo em que a página fica travada processando JS | **Onde a hidratação pesa** |
| **Scripting** | Tempo total executando JS | Custo de CPU do JS |
| **JS load (transf.)** | JS baixado ao abrir a página (comprimido) | Custo de rede |
| **JS load (real)** | Mesmo JS, descomprimido | O que o navegador precisa processar |
| **JS após rolar** | Total depois de rolar e interagir | Inclui ilhas que carregam depois, para a comparação ser justa |

Os tamanhos de JS são sempre iguais entre execuções. Os tempos (LCP, TBT, Scripting) variam, por isso a mediana e a faixa mín–máx do TBT.

### Para a comparação ser justa

- Mesma máquina, notebook na tomada e outros apps pesados fechados.
- Meça as duas versões no mesmo dia, uma logo depois da outra.
- No branch `ogygia`, mude **só** o necessário para usar ilhas.
- Antes de medir o ogygia, teste se todos os botões funcionam. Um componente que não foi marcado como ilha vira HTML morto, e aí a versão parece mais leve por estar quebrada.
- Se os números de TBT variarem muito (faixa mín–máx larga), rode com `--runs 7` ou mais.

## Medição manual (opcional, para conferir)

1. `bun run build` e `bun run preview`
2. Chrome em janela anônima → DevTools → **Network** → marque **Disable cache** → filtro **JS** → `Ctrl+Shift+R`
3. Na barra de baixo: `transferred` = comprimido, `resources` = real
4. **Performance** → engrenagem → **CPU 6x slowdown** + **Fast 4G** → gravar com reload → anote o tempo de **Scripting** e as tarefas longas (vermelhas)
