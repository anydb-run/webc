# Lynx Cross-Platform Debugging and Desktop Build Guide

This repository uses React-free Lynx Direct Element PAPI with a dual-thread (MTS / BTS) approach, allowing a single `ui/<Comp>/_.js` to produce both Web output and `main.lynx.bundle`.

## 1. Web / Lynx Dual-End Runtime Principles

- Rendering primitive mapping (see [pkg/lynx/](../../pkg/lynx/)):
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`; `$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` maintains internal `__CreateText` + `__CreateRawText` nodes in a `WeakMap` and merges them via the `__FlushElementTree` microtask
  - `$on(el, evt, fn)` multiplexes `__AddEvent` via `WeakMap` to prevent the same event from overwriting historical callbacks
- Style boundaries (`_.styl`):
  - Prefer basic class selectors (`.Root`, `.Root > .Child`, `.Root.Active`)
  - Do not combine Lynx activation/state classes (e.g., `.Pop.A`, `.Open`, `.Hide`) with Web-exclusive pseudo-classes (`:hover`, `:focus-within`) in the same comma-separated selector group, as the Lynx template encoder will drop the entire group of rules
  - Core interactions and layouts must not rely on Web-exclusive features such as tag-name selectors, `:has()`, `::backdrop`, or `::-webkit-scrollbar`

## 2. Dev Debugging and Hot-Reload Bridging

- Launch single-component Web + Lynx dual-end debugging:

```sh
bun dev Copy --lynx
```

- The terminal prints local and LAN bundle URLs for on-device Lynx Explorer to scan or enter for preview:
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- Auto-reload channel `/_webc_reload`:
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) provides the SSE endpoint `/_webc_reload` on the Lynx dev server
  - After an incremental rebuild completes without errors, it broadcasts `data: reload`; [main.js](../../desktop/lynxtron/main.js) automatically subscribes and refreshes the page when `WEBC_LYNX_URL` is set

## 3. Four-Layer Testing and Headless Regression Framework

- Layer 1 (full-component Lynx PAPI headless runtime): [lynx.components.test.js](../../test/lynx.components.test.js) maps `@webc.site/lynx` in an environment where `document`/`window`/`localStorage` are disabled, covering mount, event dispatch, MTS/BTS cross-thread language switching, and unmount cleanup for each cross-platform component.
- Layer 2 (full Lynx Bundle and selector gate): [lynx.components.test.js](../../test/lynx.components.test.js) builds `main.lynx.bundle` for all components and checks compile warnings, ensuring functional state selectors such as `.A`, `.Open`, `.Hide`, `.Out`, `.Done` are not stripped by the template encoder.
- Layer 3 (desktop Lynxtron rendering and screenshot): Launch by setting `WEBC_LYNX_URL` in `desktop/lynxtron/`; combined with `WEBC_SHOT=<path>` and `WEBC_SHOT_MS`, it automatically captures a screenshot after the first frame renders and exits, enabling desktop true-engine visual regression.
- Layer 4 (on-device Lynx Explorer): Use `bun dev <Comp> --lynx` and `bun run build -- --target all` to verify gestures, native scrolling, and system clipboard interactions on a real device.
