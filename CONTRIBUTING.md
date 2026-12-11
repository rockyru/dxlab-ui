# Contributing to DXLAB UI

Thanks for helping. Small, focused pull requests are easiest to review.

## Before you start

- For a new component or a breaking change, open an issue first so we can agree on the API.
- Bug fixes and docs improvements can go straight to a pull request.

## Making a change

1. Fork the repo and create a branch from `main`.
2. `npm install`, then `npm run dev`.
3. Edit the source in `registry/vue/` and `registry/react/`. Keep the Vue and React versions in step: same props, same tokens, same accessibility behaviour. `npm test` runs a parity check that names any prop, event or default that differs; a deliberate difference goes in the allowlist in `tests/parity.test.ts` with a reason.
4. Update the catalog entry in `app/data/ui/` (props, usage, description).
5. Run `npm run registry:build`.
6. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`.

## Component guidelines

- Style only with the `--dx-*` tokens, never hard-coded colours.
- Keyboard support and visible focus are required. Use Reka UI (Vue) and Radix (React) primitives for interactive behaviour.
- Respect `prefers-reduced-motion`.
- No runtime dependencies beyond what the registry item declares.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org): `feat(ui): ...`, `fix(registry): ...`, `docs: ...`.

By contributing, you agree that your contributions are licensed under the MIT License.
