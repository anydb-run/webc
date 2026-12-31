# Component Development Workflow

Four-layer reusable component architecture and development loop.

## 1. Layering and Common Code Reuse

- Platform primitives layer [pkg/](../../../pkg/): Stores compiler and runtime primitives along with build tools; no visual themes or business logic go here
- Pure JS utility layer (`ui/<name>/`, camelCase, e.g. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Stores pure JS behaviors and utility logic reusable across components; contains no `_.styl` or `demo/`, and can be consumed as a first-class module via `webc add` or single-file CDN import. On the showcase site it is filed under purpose-based categories such as "Pure Scripts" or "Requests & Routing"
- Base style component layer (`style` category, PascalCase): e.g. [Lg](../../../ui/Lg/) (design tokens and glassmorphism), [Bg](../../../ui/Bg/) (seamless canvas background), [Btn](../../../ui/Btn/) (unified button system), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` exports no JS and only performs side-effect imports of its own `_.styl` and base style components
- Interaction & content component layer (`ui` category, PascalCase): Reuses base style components and pure JS utility modules; exports pure-function mount interfaces that return an unmount handle or a control collection (for multi-handle tuples, `unmount` goes last; for 4+ items, return a named object)
- Showcase site assembly layer [site/](../../../site/): Retains page configuration [site.nt](../../../site/site.nt), Pug skeletons, and entry scripts; all generic interactions, primitives, and layout are pushed down to `ui/` or `pkg/`
- Shared demo layout [ui/_demo/](../../../ui/_demo/): The `_`-prefixed directory provides component `demo/` folders with reusable sample-data generators and shared layout styles (e.g. `.DemoRow`, `.DemoCol`, `.DemoMsg`); the build and distribution pipeline automatically ignores underscore-prefixed directories

## 2. Scaffolding and Directory Layout

- Before creating a new component, review existing components in [ui/](../../../ui/) and the [Component Quick Reference](../../../skill/ls.md); reuse or extend any applicable base capabilities first.
- The scaffold automatically updates [component groups](../../../site/compGroup.js). CamelCase utilities are filed under `cat_js`; PascalCase components under `cat_ui`. You can also use `--cat` to target an existing group. Run `bun new motionCurve` at the repo root to create a camelCase pure-script component. The scaffold generates only `_.js` and `i18n/zh/README.md`. Replace the stub functions, then verify both standalone import and the real consumer. See [ease](../../../ui/ease/) and [textSegment](../../../ui/textSegment/) for reference.
- Components with styles and demos use PascalCase; run the command below to generate the full directory.

```sh
bun new Alert
```

- Directory structure conventions:
  - `ui/<Comp>/_.js`: Component entry point
  - `ui/<Comp>/_.styl`: Component styles
  - `ui/<Comp>/demo/`: Standalone preview entry and `demo/i18n/zh/_.nt` demo entries (automatically ignored by `dl`/`pub` and `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: Component Chinese entries (only copy used by the component itself)
  - `ui/<Comp>/i18n/zh/README.md`: Component Chinese documentation
  - `ui/<Comp>/svg/`: Component-specific SVG icons (create as needed)

## 3. Writing Component Logic (`ui/<Comp>/_.js`)

- Before development, read the [JS Coding Standards](../../../skill/js.md) (pure functions, no `class`, arrow functions, merged `const` declarations, list variables suffixed with `_li`, English comments).
- Import all node, query, and cleanup primitives uniformly from [dom](../../../ui/dom/) (`../dom/_.js`):
  - Containers and tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operations and queries: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events and unmount: `$on`, `$esc`, `$root`, `$un` (aggregates multiple unmount functions and guarantees idempotent cleanup), `$unPush` (collects only function-type optional unmount handles)
- Do not call `document.createElement` directly; when cleaning up or replacing dynamic list children, use `$rm` or `$clear` rather than relying on `.textContent = ''` to keep behavior consistent across browsers and headless test environments.
- Components must not make business requests directly. Pass required interfaces by position to `init(load, submit)`; for a single optional feature, pass all its callbacks by position in one call to `setXxx(a, b, c)`, registering and unregistering the whole group at once. Demos supply local data; production sites inject their own request callbacks. See the [Component Development Guide](../../../skill/webc.md) for a complete example.
- Components that accept external lists or tags must support a `(lang) => ...` loader or provide an in-place update handler such as `init(title, item_li)`. Independent state is updated via `setActive` to ensure language switching applies changes without a refresh while preserving user interaction state (see [Internationalization and Documentation Standards](./i18n.md) for details).
- Cross-component dependencies should be imported directly via relative paths (e.g., `import '../Btn/_.js'` or `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) and `webc add` will automatically resolve transitive dependencies.

## 4. Write styles and icons (`ui/<Comp>/_.styl`)

- Follow the [Styling and Seamless Design Standards](./styl.md). Prioritize reusing `Lg` variable tokens and `Btn`/`Badge` class names, and do not use cross-component `@import`.

## 5. Write standalone demos and documentation

- Refer to the [Demo and Debugging Guide](./demo.md) for demo standards, and to the [Internationalization and Documentation Standards](./i18n.md) for glossary entry and README standards.

## 6. Testing and visual acceptance

1. Add unit tests for the new component in [ui.component.test.js](../../../test/ui.component.test.js). When files are added or removed under `ui/` or cross-component dependencies change, also update [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js), and [cli.test.js](../../../test/cli.test.js).
2. Run `bun test` to verify component behavior, the two-step build (`dl` -> `pub`), `add` dependency installation, and the demo site build.
3. Run `bun dev <Comp>` and `bun dev`, then open `http://127.0.0.1:3000` in a browser to check the desktop view (`1280x800`) and mobile view (`390x844`).

## 7. Review and multilingual translation

- Review for duplicate code and class name conflicts against the [JS Code Standards](../../../skill/js.md) and [Styling and Seamless Design Standards](./styl.md).
- After finalizing the Chinese documentation and glossary entries, run `bun run tran` to generate the remaining language versions.
