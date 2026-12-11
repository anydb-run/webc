# Demo Writing & Debugging Guide

Each component ships a self-contained preview under `ui/<Comp>/demo/` with zero backend prerequisites and i18n support, making standalone debugging and browser-automation acceptance checks straightforward.

## 1. Demo Authoring Conventions (`ui/<Comp>/demo/`)

- The entry file `demo/_.js` exports a pure function `(dom) => unmount`; on unmount it calls `$un([...], () => $rm(dom, wrap))` to tear down the component, `i18n` subscriptions, and DOM nodes.
- Demo copy lives in `demo/i18n/zh/_.nt` and is refreshed in place via `$i18n` (hardcoding natural-language strings is prohibited, and cross-boundary reuse of the component's own `_.nt` is not allowed when `demo/i18n/` does not exist).
- For generic container layout, prefer reusing [ui/_demo](../../ui/_demo/_.js) (e.g. `DemoRow`, `DemoCol`, `DemoMsg`); demo-specific styles go in `demo/_.styl`, and presentation-only spacing, backgrounds, or borders must not be written back into the component's own `_.styl`.
- Do not use `@import '../_.styl'` or cross-component `@import` in `demo/_.styl`; pull in the target and dependent components via JS `import` instead.
- Use mock data to showcase core states and typical interactions; avoid duplicating redundant elements:
  - Do not repeat the component name, write long descriptions, or add a "Chinese / English" language-toggle button inside the demo
  - The showcase site's top bar already integrates [I18n](../../ui/I18n/); when debugging a single component with `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automatically mounts a global language switcher in the top-right corner
  - Modal / dialog components (e.g. [Box](../../ui/Box/)) should be triggered by a button click; do not auto-open on mount and block the entire page

## 2. Local Debugging Commands

- Start the full-library showcase preview (the index is rebuilt and hot-reloaded automatically whenever `ui/` components or entries are added or modified):

```sh
bun dev
```

- Start an isolated single-component preview (supports HMR and i18n entry hot-reload):

```sh
bun dev Copy
```

- Always access `http://127.0.0.1:3000` in the browser (use `127.0.0.1` instead of `localhost`).

## 3. Browser Acceptance Checklist

- Verify that the console and network panel show no 4xx/5xx responses or script exceptions.
- No horizontal scroll overflow on desktop (`1280x800`) or mobile (`390x844`).
- When switching languages (e.g. zh / en / ja / ar-RTL), demo titles, buttons, and status copy update in place in sync.
- Tabs, dropdowns, modal open / close (Esc or overlay click), copy feedback, search filtering, and keyboard navigation all trigger correctly.
- Card lists, input fields, code blocks, and icon buttons have aligned borders with no text squeezing or unwanted wrapping.
