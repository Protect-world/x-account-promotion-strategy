# Code & Candles — Unlock Arena Code

[English](README.md) | [简体中文](README.zh-CN.md)

A single-page traffic funnel that turns X (Twitter) engagement into Arena Code
visitors. Visitors must reference a real post from **@codeandcandles** and follow
the account before the direct link is revealed.

> Not affiliated with Arena. This is an independent gateway page.

## Live Flow

| Step | Screen | What it does |
| --- | --- | --- |
| 1 | Drop a post link | Validates that the pasted URL is an actual `x.com/codeandcandles/status/<id>` post (also accepts `twitter.com`, `www.` / `mobile.` prefixes and `/photo/` / `/video/` suffixes). |
| 2 | Follow on X | Deep-links to the profile, asks for the bell → "All posts". The confirm button stays disabled until the profile link has been opened. |
| 3 | You're unlocked | Reveals `https://arena.ai/code/direct` with one-tap copy and a direct CTA. |

<p align="center">
  <img src="docs/screenshots/step-1.png" width="720" alt="Step 1 — Drop a post link" />
</p>
<p align="center">
  <img src="docs/screenshots/step-2.png" width="720" alt="Step 2 — Follow on X" />
</p>
<p align="center">
  <img src="docs/screenshots/step-3.png" width="720" alt="Step 3 — You're unlocked" />
</p>

## Why this shape

- **Engagement-first gate** — requiring a real post link means only readers who
  actually saw the content reach the destination, which rewards the X account
  with replies, follows, and notification opt-ins.
- **Zero backend** — validation and state are fully client-side, so the whole app
  builds into one self-contained HTML file that can be hosted anywhere static.
- **No tracking, no cookies** — nothing leaves the browser.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript 5.9](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) with `vite-plugin-singlefile` (ships one HTML file)
- [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [lucide-react](https://lucide.dev/) icons, DM Sans variable font

## Getting Started

Requires Node.js 22+ and pnpm 11+.

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # emits a single self-contained dist/index.html
pnpm preview    # serve the production build locally
```

### pnpm 11 note

`pnpm install` fails with `ERR_PNPM_IGNORED_BUILDS` unless esbuild is approved.
This repo ships the approval in `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  esbuild: true
```

## Customizing

All funnel constants live at the top of [`src/App.tsx`](src/App.tsx):

```ts
const handle = '@codeandcandles'
const profile = 'https://x.com/codeandcandles'
const destination = 'https://arena.ai/code/direct'
```

Change `destination` to point at any other target, and update the `valid()`
regex if your handle differs.

## Repo Layout

```
src/
  App.tsx         # three-step funnel, validation, state machine
  main.tsx        # React entry
  index.css       # Tailwind import + design tokens
  utils/cn.ts     # clsx + tailwind-merge helper
docs/screenshots/ # README previews
public/valley.png # pixel-art hero used by the card
```

## License

MIT — do whatever you want, attribution appreciated.
