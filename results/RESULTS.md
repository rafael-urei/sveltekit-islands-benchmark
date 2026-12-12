# Resultados

Cada linha é a mediana de várias execuções. Gerado por `bun run measure`.

| Versão | Página | Score | LCP | TBT (mín–máx) | Scripting | JS load (transf.) | JS load (real) | JS após rolar (transf.) | JS após rolar (real) |
|---|---|---|---|---|---|---|---|---|---|
| sveltekit | `/` | 96 | 2160 ms | 107 ms (84–147) | 213 ms | 96.6 KB | 289.0 KB | 96.6 KB | 289.0 KB |
| sveltekit | `/big` | 93 | 1862 ms | 253 ms (246–260) | 326 ms | 109.0 KB | 325.6 KB | 109.0 KB | 325.6 KB |
