# Component Development Workflow

Four-layer reusable component architecture and development loop.

## 1. Layering and Public Code Reuse

- Platform Primitives Layer [pkg/](../../pkg/): houses DOM primitives, reactivity, compiler, and build tools; no visual themes or business logic
- Pure JS utility layer (`ui/<name>/`, camelCase naming, e.g. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): stores cross-component reusable pure JS behaviors and utility logic; excludes `_.styl` and `demo/`, and can participate as a first-class module in `webc add`, CDN single-file imports, and the "Pure JS Utilities" category on the showcase site
- Basic style component layer (`style` class, PascalCase naming): e.g., [Lg](../../ui/Lg/) (design tokens and glassmorphism), [Bg](../../ui/Bg/) (seamless canvas background), [Btn](../../ui/Btn/) (unified button system), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` has no JS exports, only side-effect imports of its own `_.styl` and basic style components
- Interaction and content component layer (`ui` classes, PascalCase naming): reuses base style components and pure JS utility modules, exporting pure function mount interfaces that return an unmount handle or a control collection (for multi-handle tuples, `unmount` is placed last; four or more items return a named object)
- Showcase site assembly layer [site/](../../site/): retains page configuration [site.nt](../../site/site.nt), Pug skeletons, and entry scripts; all generic interactions, primitives, and layouts are sunk into `ui/` or `pkg/`
- Shared demo layout [ui/_demo/](../../ui/_demo/): directories with an `_` prefix are used solely for component `demo/` to reuse common layout styles (e.g. `.DemoRow`, `.DemoCol`, `.DemoMsg`); the build and distribution pipeline automatically ignores underscore-prefixed directories

## 2. Scaffold and Directory Structure

- Before creating a new component, check existing components in [ui/](../../ui/) and the [Component Index](./README.md#built-in-components). Reuse or extend existing base capabilities whenever possible.
- Run the command to generate the directory skeleton. Use PascalCase for the component name:

```sh
bun new Alert
```

- Directory structure conventions:
  - `ui/<Comp>/_.js`: Component's main entry point
  - `ui/<Comp>/_.styl`: Component styles
  - `ui/<Comp>/demo/`: standalone preview entry and demo entries in `demo/i18n/zh/_.nt` (automatically ignored by `dl`/`pub` and `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinese locale entries for the component (only strings used by the component body)
  - `ui/<Comp>/i18n/zh/README.md`: Chinese documentation for the component
  - `ui/<Comp>/svg/`: Component-specific SVG icons (created as needed)

## 3. Writing Component Logic (`ui/<Comp>/_.js`)

- Before development, read the [JS Code Style Guide](../../skill/js.md) (pure functions without `class`, arrow functions, coalesced `const` declarations, list variables ending with `_li`, and English comments).
- Nodes, queries, and cleanup are uniformly imported as primitives from [dom](../../ui/dom/) (`../dom/_.js`):
  - Containers and tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operations and queries: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events and unmount: `$on`, `$esc`, `$root`, `$un` (aggregates multiple unmount functions and guarantees idempotent cleanup)
- Direct calls to `document.createElement` are prohibited. Use `$rm` or `$clear` when cleaning up or replacing child nodes in dynamic lists; do not rely on `.textContent = ''`, to ensure consistent behavior between browser and headless test environments.
- Data interfaces are decoupled from the backend; data fetching and state callbacks are passed in as parameters. Components that accept external lists or labels must support a `(lang) => ...` loader or provide in-place update handles such as `setList`/`setLabels`/`setTitle`, ensuring that language switches sync changes without a page refresh while preserving user interaction state (see [i18n and Documentation Specification](./i18n.md)).
- Import cross-component dependencies directly using relative paths (e.g., `import '../Btn/_.js'` or `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../pkg/cli/src/cmd/dl.js) and `webc add` will automatically resolve and pass down dependencies.

## 4. Writing Styles and Icons (`ui/<Comp>/_.styl`)

- Follow the [Style and Seamless Design Specification](./styl.md); prefer reusing `Lg` variable tokens and `Btn`/`Badge` class names. Cross-component `@import` is prohibited.

## 5. Writing Standalone Demos and Documentation

- See the [Demos and Debugging Guide](./demo.md) for demo standards. See the [Multilingual and Documentation Standards](./i18n.md) for text entry and README standards.

## 6. Testing and Visual Acceptance

1. Add unit tests for the new component in [ui.components.test.js](../../test/ui.components.test.js). When adding or removing files in the `ui/` directory or changing cross-component dependencies, also update [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js), and [cli.test.js](../../test/cli.test.js).
2. Run `bun test` to verify component behavior, the two-step build process (`dl` -> `pub`), `add` dependency installation, and showcase site construction.
3. Run `bun dev <Comp>` and `bun dev`, then open `http://127.0.0.1:3000` in a browser to verify desktop (`1280x800`) and mobile (`390x844`).

## 7. Review and Multilingual Translation

- Review for duplicate code and class name conflicts against the [JS Code Style Guide](../../skill/js.md) and [Style and Seamless Design Standards](./styl.md).
- After finalizing the Chinese documentation and text entries, run `bun run tran` to generate the other language versions.
