# CyberFest 2027 — visual upgrade progress

Read this first after a context reset. Branch: `feat/conclave-arenas` (from `fix/standalone-hardening`).

## How the project works
- Static site, no framework build. `src/` is the source of truth; `node tools/build.mjs` regenerates `app/app.js`.
  - `src/Main.html` + `src/Main.js`: hero/intro bird animation (14 feather pieces), nav, scene bar, section rail.
  - `src/Sections.html` + `src/Sections.js`: all content sections (about → footer).
  - `src/runtime.js`: tiny template runtime (`{{binding}}`, `<sc-for>`, `<sc-if>`, `<dc-import>`), React 18 UMD.
- Scroll-driven CSS vars set by `Sections.frame()`: `data-sp="e"` → `--e` (enter 0..1), `"t"` → `--t`, `"p"` (pinned) → `--p`.
  When reduced motion is on, nothing is live and every var falls back to its default (usually 1 = final state).
- Local preview with production headers/CSP: `node tools/serve.mjs 5174` (launch config `cf-2027`).
- Perf probe: `tools/perf-probe.js` (idle rAF/s, scroll frame timing, transfer size).
- Emblem source space ≈ 1720×890; piece boxes in `Main.js setupPieces()` (L1–L6 left wing, R1–R6 right wing, CT/CB body).

## Direction (chosen)
"One emblem, two wings." The bird is the brand's strongest asset and the intro already splits it toward two arenas.
- CTF = the left wing. Six feathers = six expected categories. Dark, precise: feathers sit unlit until a category is
  chosen (touch/keyboard/pointer), then that feather is revealed in ice blue. Theme: hidden signals, discovery.
- Hackathon = the right wing. Pinned sequence: loose parts (Ideate) → feathers snap into their slots along
  construction marks (Build) → solid wing joins the body (Impact). Theme: construction, working prototype.
- Rejected: editorial-poster-only direction (less specific to CyberFest); blueprint/terminal direction (generic hacker look).
- Palette unchanged (#060709 ground, #ECEFF3 paper, #9CCFEA ice signal). Space Grotesk / DM Sans / IBM Plex Mono kept.
- No new dependencies. Replace canvas network + morphing blobs with feather artwork (cheaper, on-brand).

## Baseline (before) — evidence
Screenshots: `docs/shots/before-*.jpg`. Measured in the Claude desktop browser pane (Chromium, emulated viewport,
fast Windows PC — NOT a real Android phone).
- 1440×900 warm scroll pass: p50 16.7ms, p90 16.8ms, 2–3 frames >33ms, one 333ms hitch. Transfer 165KB, 22 requests, DOM 810.
- 390×844: page height 20,137px (~24 screens). Scroll p50 16.7, p90 16.8–16.9, 1–3 frames >33ms. Idle rAF/s ≤5.
- Weaknesses: CTF top half mostly empty on desktop; category list is hover-only (no touch/keyboard); network canvas
  barely visible on desktop; 3× "To be announced" cells. Hackathon blobs read as generic filler, phone version is a
  block mosaic; three identical dashed "Theme to be announced" cards; repeated TBA across event/schedule/sessions.

## Log
- Split app.js → src/ + tools/build.mjs (verified identical templates/classes).

## Next
- Implement CTF + Hackathon rebuild; conclave wording; consolidate TBA; review rounds.
