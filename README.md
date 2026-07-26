# Sam's Bottles — Alpine Glass marketing site

Single-page Next.js demo for **Sam's Summit Flask**: Apple-style scroll storytelling, sticky R3F thermos, frosted Alpine Glass UI, and a fully fake cart → checkout → order success flow.

## Deploy (GitHub Pages)

Static export ships to [GitHub Pages](https://5hadowblaze.github.io/sams-bottles/) via `.github/workflows/deploy-pages.yml` on every push to `main`.

```bash
GITHUB_PAGES=true npm run build   # writes ./out with /sams-bottles basePath
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production static export (no basePath)
npm run lint    # ESLint
```

## 3D model

| | |
|---|---|
| **GLB path** | [`public/models/sams_bottle.glb`](public/models/sams_bottle.glb) |
| **Loader** | `components/three/SummitFlask.tsx` (`FLASK_MODEL_PATH = "/models/sams_bottle.glb"`) |
| **Swap tip** | Replace the file in place (same path) or update `FLASK_MODEL_PATH` + preload |

Mesh notes live in [`lib/bottle-materials.md`](lib/bottle-materials.md).

### Color materials (runtime)

Collection swatches write to Zustand [`lib/flask-color-store.ts`](lib/flask-color-store.ts). The sticky scene recolors the body material named **`Green`** (`Termo_Green_0`):

| Color ID | Product name | Hex | Notes |
|---|---|---|---|
| `glacier` | Glacier White | `#F4F8FB` | Low metalness |
| `mineral` | Mineral Blue | `#7BA3B8` | Mid metalness |
| `midnight` | Midnight Steel | `#1A3A4A` | Higher metalness |

Cap **Metal** and **Rubber** materials are left alone.

### No brand decal

All mesh UVs are `(0,0)` — unusable for a texture/decal. Branding stays in HTML (nav, headlines). Do not expect a "SAM'S" label on the GLB.

## Scroll choreography

[`lib/scroll-timeline.ts`](lib/scroll-timeline.ts) keyframes drive GSAP ScrollTrigger on `#story-scroll` (Hero → Collection). Desktop: bottle center → left → right → close-up → park/fade. Mobile uses tighter X travel.

## Accessibility / perf

- `prefers-reduced-motion: reduce` → static CSS flask fallback (no WebGL / scrub); motion components mute blur/offset; glass distortion off
- WebGL mounts after idle (first paint + fonts first); DPR capped (`[1, 1.25]` mobile / `[1, 1.5]` desktop); contact shadows skipped on small viewports
- No WebGL → same static fallback

## Commerce (fake)

`SiteChrome` wires `GlassNav` → `CartDrawer` → `CheckoutDialog` → `OrderSuccess`. Cart persists in `localStorage` via Zustand. No real payments or backend.

## Stack

Next.js App Router · TypeScript · Tailwind v4 · shadcn/ui · Motion · R3F + Drei · GSAP ScrollTrigger · Zustand
