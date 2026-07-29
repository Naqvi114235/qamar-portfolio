# Syed Qamar Abbas — Portfolio

Portfolio site for a PCB designer and embedded systems engineer. Copy and board
renders are sourced from the original portfolio deck.

**Stack:** React 19 + Vite + Tailwind CSS v4 + shadcn/ui, TypeScript.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # tsc -> vite build -> token collision check
npm run preview
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes `dist/` to GitHub Pages.

`vite.config.ts` sets `base: "/qamar-portfolio/"` to match the repo name. If the
repo is renamed, or moved to a `<user>.github.io` user site (where the base is
`/`), update that value or every built asset URL will 404.

## Notes

`scripts/check-tokens.mjs` runs after every build. Tailwind v4 treats
`text-<name>` as a color utility whenever a `--color-<name>` theme token exists,
so naming a token after a built-in font size (`base`, `sm`, `lg`, …) silently
turns `text-base` into a color and makes body copy vanish with no build error.
The script fails the build if that regression is reintroduced.
