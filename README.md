# JETSET Pilates landing page

A single-page React app built for **Bertus "Bert" Albertse**, CEO & President of JETSET Franchising, LLC. Mobile-first. Runs on the Revryze design system only. One goal: book the call.

Stack: React 18 + Vite + Tailwind CSS. No router. Anchor scroll to section IDs. Deployable to Replit with zero config changes after a GitHub import.

## What lives where

- `src/data/jetset.js` — **all** prospect data, facts, links, and calculator defaults. This is the only file you edit before send.
- `src/lib/analytics.js` — event emitter. POSTs to `LINKS.analyticsEndpoint` if set, else `console.log`s.
- `src/components/` — one component per section, plus reusable `Slider`, `FactTile`, `SectionLabel`, `VideoPlayer`, `BookButton`.
- `public/assets/` — `video-thumb.jpg`, `jetset-logo.svg` (single use), `favicon.svg`.

## Before you send

Open `src/data/jetset.js` and set these three constants in `LINKS`:

```js
videoUrl:  'REPLACE_WITH_VIDEO_URL'   // mp4 URL, YouTube/Vimeo URL, or embed HTML string
bookingUrl:'REPLACE_WITH_BOOKING_URL' // Calendly/SavvyCal/Cal.com URL embeds inline; anything else opens as a button
analyticsEndpoint:'REPLACE_WITH_ENDPOINT' // event sink; leave as-is to console.log events
```

Then replace the two placeholder assets:

- `public/assets/video-thumb.jpg` — ~1200px wide, compressed. Mike chest-up holding the rugby jersey, near-black background. Until you add it, the player shows a branded fallback.
- `public/assets/jetset-logo.svg` — the official JETSET wordmark (used once, small, in "The Homework").

## Video host

`VideoPlayer.jsx` is player-agnostic. It reads `LINKS.videoUrl` and switches on the URL:

- an **.mp4 / .webm** URL renders a native `<video controls preload="metadata" poster>`
- a **YouTube or Vimeo** URL renders the correct embed iframe
- an **embed HTML string** (starts with `<`) renders via a container

Click-to-play with the custom thumbnail. Not autoplay. Swapping hosts means changing one constant.

## Analytics events

`track(eventName, payload)` fires:

| event | when | payload |
| --- | --- | --- |
| `page_load` | on mount | — |
| `video_play` | play clicked | — |
| `video_progress` | 25/50/75/100% (native mp4) | `{ percent }` |
| `section_view` | section scrolls into view, once each | `{ id }` |
| `calculator_interact` | slider change, debounced 400ms | `{ calc, input, value }` |
| `booking_click` | any booking button/embed | `{ location }` |

## Local development

```
npm install
npm run dev        # http://localhost:5000
npm run build      # outputs /dist
npm run preview    # serves the production build
```

Node 18+.

## Deploy to Replit

1. Import the GitHub repo into Replit (Create Repl > Import from GitHub).
2. Replit auto-detects Vite. If not, set Run = `npm run dev`. The Vite config already binds host `0.0.0.0`, port `5000`, and allows `*.replit.dev` preview hosts.
3. `npm install` runs automatically. If not: open Shell, run `npm install`.
4. Open `src/data/jetset.js`. Set `LINKS.videoUrl`, `LINKS.bookingUrl`, `LINKS.analyticsEndpoint`.
5. Replace `public/assets/video-thumb.jpg` and `public/assets/jetset-logo.svg`.
6. Click Run to preview. For production: `npm run build`, serve `/dist` (Replit static deploy or `npm run preview`).
7. QR code should point at the deployed Replit URL (or the custom domain mapped to it).

## Calculator model

Both calculators are pure functions seeded from `PRELAUNCH_DEFAULTS` / `ALWAYSON_DEFAULTS` in the data file. No browser storage. Every FDD-backed input cites its item; every benchmark input carries "Revryze benchmark from 100+ launches. Set this to your real number." Model constants (gross margin, ramp rate, show rate, close rate) are documented as comments in `src/data/jetset.js`, not shown as inputs. The full model, with worked examples, lives in the build spec.
