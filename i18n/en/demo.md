# Demo Writing & Debugging Guide

Each component ships with a self-contained preview under `ui/<Comp>/demo/`, requiring zero backend dependencies, so you can debug it in isolation or run browser-automation acceptance checks.

## 1. Demo Authoring Conventions (`ui/<Comp>/demo/`)

- The entry file `demo/_.js` exports a pure function `(dom) => unmount`; it must clean up the component and any event subscriptions on unmount.
- Demo layout styles belong in `demo/_.styl`. Do not back-port presentation-only spacing, backgrounds, or borders into the component's own `_.styl`.
- Do not use `@import '../_.styl'` or cross-component `@import` in `demo/_.styl`; pull in the target and dependent components via JS `import` instead.
- Use mock data to showcase core states and typical interactions; avoid duplicating redundant elements:
  - Do not repeat the component name, write long descriptions, or add a "Chinese / English" language-toggle button inside the demo
  - The showcase site's top bar already integrates [I18n](../../ui/I18n/); when debugging a single component with `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automatically mounts a global language switcher in the top-right corner
  - Modal / dialog components (e.g. [Box](../../ui/Box/)) should be triggered by a button click; do not auto-open on mount and block the entire page

## 2. Local Debugging Commands

- Start the full-library showcase preview:

```sh
bun dev
```

- Start an isolated single-component preview (supports HMR and i18n entry hot-reload):

```sh
bun dev Copy
```

- Always access `http://127.0.0.1:3000` in the browser (use `127.0.0.1` instead of `localhost`).
- After adding or removing a component directory under `ui/`, restart `bun dev` so the directory index cache rescans all components.

## 3. Browser Acceptance Checklist

- Verify that the console and network panel show no 4xx/5xx responses or script exceptions.
- No horizontal scroll overflow on desktop (`1280x800`) or mobile (`390x844`).
- Tabs, dropdowns, modal open / close (Esc or overlay click), copy feedback, search filtering, and keyboard navigation all trigger correctly.
- Card lists, input fields, code blocks, and icon buttons have aligned borders with no text squeezing or unwanted wrapping.
