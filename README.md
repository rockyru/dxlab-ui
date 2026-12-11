# DXLAB UI

A registry for the [shadcn](https://ui.shadcn.com) and [shadcn-vue](https://www.shadcn-vue.com) CLIs: components, charts, app shells and **agent-ops blocks** as **Vue 3 (Reka UI)** and **React (Radix)** source.

- **Same API in both frameworks.** Every item has a Vue and a React version with the same props, events and defaults. `tests/parity.test.ts` fails if they drift.
- **Blocks for running agents, not just chatting with them:** tool-call approval, run timeline, token and cost meter, eval results, agent fleet status, and failure/retry. Tool and usage props match the Vercel AI SDK shapes, so you can pass its objects straight in.
- **Your brand colour.** Signal orange is the default; the [theme builder](https://ui.dxlab.cloud/tokens#theme-builder) makes an install URL for any accent.

It is not a replacement for shadcn/ui. The CLI copies the source into your project, and from then on the code is yours to edit.

**Docs:** https://ui.dxlab.cloud

## Install a component

React:

```sh
npx shadcn@latest add https://ui.dxlab.cloud/r/button.json
```

Vue:

```sh
npx shadcn-vue@latest add https://ui.dxlab.cloud/r/vue/button.json
```

Each item installs the shared `dx-tokens` theme (light and dark `--dx-*` CSS variables) as a dependency. See [Installation & CLI](https://ui.dxlab.cloud/cli) for namespace setup and [Design tokens](https://ui.dxlab.cloud/tokens) for the full variable list.

## Repository layout

| Path | What it holds |
| --- | --- |
| `registry/vue/*.vue` | Vue component source. The single source of truth for what `shadcn-vue add` installs. |
| `registry/react/*.tsx` | React component source for `shadcn add`. |
| `app/assets/dxlab-ui.css` | The `--dx-*` design tokens. |
| `app/data/ui/` | Catalog metadata (props, usage, categories) for every item. |
| `app/` | The Nuxt docs site served at ui.dxlab.cloud. |
| `server/routes/r/` | Registry JSON endpoints (`/r/[name].json`, `/r/vue/[name].json`, `/r/registry.json`). |
| `scripts/build-registry.mjs` | Builds `app/data/ui/registrySources.generated.ts` from the registry files. |

Charts, blocks and templates are registry files too: `app/data/ui/charts.ts` and `blocks.ts` hold only their docs metadata.

## Develop

Requires Node 22 or later.

```sh
npm install
npm run dev        # http://localhost:3000, rebuilds the registry first
```

After editing anything under `registry/` or the tokens, run `npm run registry:build`. The tests fail if the generated file is stale.

## Verify

```sh
npm run lint
npm run typecheck
npm run typecheck:registry   # React (tsc) and Vue (vue-tsc) sources
npm test
npm run build
npm run test:e2e             # Playwright, needs `npx playwright install` once
npm run test:install         # installs items into throwaway apps with the real CLIs
```

The e2e and install checks need a running site. CI serves the built Worker:

```sh
npm run build && npm run serve:built   # http://127.0.0.1:8787
DX_UI_URL=http://127.0.0.1:8787 npm run test:e2e
DX_UI_URL=http://127.0.0.1:8787 npm run test:install
```

## Deploy

The site is a Nuxt app deployed as a Cloudflare Worker (`wrangler.jsonc`) on `ui.dxlab.cloud`.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). To report a vulnerability, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Ruther Bergonia. Built by [DXLAB](https://dxlab.cloud).
