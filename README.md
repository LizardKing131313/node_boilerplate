# Node.js boilerplate

[![CI](https://github.com/LizardKing131313/node_boilerplate/actions/workflows/ci.yml/badge.svg)](https://github.com/LizardKing131313/node_boilerplate/actions/workflows/ci.yml)
[![Qodana](https://github.com/LizardKing131313/node_boilerplate/actions/workflows/qodana_code_quality.yml/badge.svg)](https://github.com/LizardKing131313/node_boilerplate/actions/workflows/qodana_code_quality.yml)
![Coverage](badges/coverage.svg)

Fastify + TypeScript (strict), ESLint (flat),
Prettier, Vitest, Playwright (API), Husky pre-commit, Qodana.

## Быстрый старт

```sh
pnpm i
pnpm dlx husky install
pnpm dlx playwright install --with-deps
make dev
```

## Команды

`make install | dev | build | preview | lint |
  typecheck | test | e2e | format | ci`

- `dev`: run in watch mode via `tsx`
- `build`: compile to `dist` via `tsc`
- `preview`: run compiled server (`node dist/index.js`)
- `test`: unit tests via Vitest
- `e2e`: API tests via Playwright (`/e2e`)
- `ci`: lint → typecheck → unit → e2e

## Стек

- **Server**: Fastify
- **Lang**: TypeScript (ESM, NodeNext)
- **Test**: Vitest (+ coverage-v8), Playwright (API)
- **Quality**: ESLint (flat, TS-aware), Prettier, Husky + lint-staged, Qodana
- **Pkg**: pnpm

## Структура

```ignorelang
.
├─ src/
│  ├─ app.ts          # buildApp(): FastifyInstance
│  └─ index.ts        # bootstrap server (PORT=3000)
├─ tests/             # unit tests (Vitest)
├─ e2e/               # e2e (Playwright API)
├─ .husky/            # git hooks
├─ .github/workflows/ # CI
└─ ...
```
