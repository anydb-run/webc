# Demo Writing and Debugging Guide

Each component has a self-contained standalone preview under `ui/<Comp>/demo/`, with zero backend prerequisites and i18n support, facilitating independent debugging and browser-based automated acceptance.

## 1. Demo Writing Conventions (`ui/<Comp>/demo/`)

- The entry file `demo/_.js` exports a pure function `(dom) => unmount`; on unmount, use `$unRoot(wrap, [...])` to clean up components, `i18n` subscriptions, and DOM nodes.
- Demo copy is written in `demo/i18n/zh/_.nt` and refreshed in place via `$i18n` (hard-coding natural language strings is forbidden, and cross-reusing the component's own `_.nt` when `demo/i18n/` is absent is also not allowed).
- Prefer reusing generic container layouts from [ui/_demo](../../../ui/_demo/_.js) (e.g., `DemoRow`, `DemoCol`, `DemoMsg`); write component-demo-specific styles in `demo/_.styl`. Do not back-write presentation-only spacing, background, or borders into the component's own `_.styl`.
- Do not write `@import '../_.styl'` or cross-component `@import` in `demo/_.styl`; the component under demo and its dependencies are pulled in via JS `import`.
- Use mock data to showcase core states and typical interactions; avoid redundant elements:
  - Do not repeat the component name, lengthy descriptions, or a "Chinese / English" language toggle button in the demo
  - The showcase site header already integrates [I18n](../../../ui/I18n/); when debugging a single component with `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) automatically mounts a global language switcher in the top-right corner
  - Modal dialog components (e.g., [Box](../../../ui/Box/)) are triggered by button clicks; do not auto-open on mount and obscure the entire page

## 2. Local Debug Commands

- Start the full-library showcase site preview (automatically rebuilds the index and hot-reloads when `ui/` components or locale entries are added or modified):

```sh
bun dev
```

- Start a single-component isolated preview (supports HMR and hot-updating of locale entries):

```sh
bun dev Copy
```

- Access `http://127.0.0.1:3000` in the browser uniformly (use `127.0.0.1` instead of `localhost`).

## 3. Browser Acceptance Checklist

- Verify that the console and network requests have no 4xx/5xx errors or script exceptions.
- No horizontal scrollbar overflow on desktop (`1280x800`) or mobile (`390x844`).
- When switching languages (e.g., Chinese / English / Japanese / Arabic RTL), demo titles, buttons, and status text refresh in place synchronously.
- Tabs, dropdowns, modal open, Esc/overlay dismiss, copy feedback, search filter, and keyboard navigation all trigger correctly.
- Card lists, input fields, code blocks, and icon buttons have aligned borders with no text squeezing or wrapping.
