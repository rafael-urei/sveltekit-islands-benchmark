# Resultados

Cada linha é a mediana de várias execuções. Gerado por `bun run measure`.

| Versão | Página | Score | LCP | TBT (mín–máx) | Scripting | JS load (transf.) | JS load (real) | JS após rolar (transf.) | JS após rolar (real) |
|---|---|---|---|---|---|---|---|---|---|
| sveltekit | `/` | 96 | 2160 ms | 107 ms (84–147) | 213 ms | 96.6 KB | 289.0 KB | 96.6 KB | 289.0 KB |
| sveltekit | `/big` | 93 | 1862 ms | 253 ms (246–260) | 326 ms | 109.0 KB | 325.6 KB | 109.0 KB | 325.6 KB |
| ogygia | `/` | 99 | 1652 ms | 0 ms (0–0) | 51 ms | 36.7 KB | 99.7 KB | 135.6 KB | 367.7 KB |
| ogygia | `/big` | 99 | 1759 ms | 22 ms (17–40) | 52 ms | 36.7 KB | 99.7 KB | 141.8 KB | 382.0 KB |
| sveltekit-lite | `/` | 97 | 2119 ms | 79 ms (76–173) | 186 ms | 88.2 KB | 260.3 KB | 88.2 KB | 260.3 KB |
| sveltekit-lite | `/big` | 93 | 1891 ms | 224 ms (212–264) | 299 ms | 100.6 KB | 296.8 KB | 100.6 KB | 296.8 KB |
| ogygia-lite | `/` | 99 | 1707 ms | 12 ms (0–19) | 61 ms | 36.7 KB | 99.7 KB | 127.1 KB | 339.1 KB |
| ogygia-lite | `/big` | 98 | 1874 ms | 41 ms (36–82) | 64 ms | 36.7 KB | 99.7 KB | 133.3 KB | 353.3 KB |
