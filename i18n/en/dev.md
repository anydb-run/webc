# Component Development Workflow

Four-layer reusable component architecture and development loop.

## 1. Layering and Public Code Reuse

- Platform primitive layer [pkg/](../../pkg/): Houses compiler, runtime primitives, and build tools; no visual themes or business logic
- Pure JS utility layer (`ui/<name>/`, using camelCase, e.g., [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): stores reusable pure JS behaviors and utility logic across components; excludes `_.styl` and `demo/`, and can be treated as a first-class module for use with `webc add` or single-file CDN imports. On the showcase site, it is categorized under sections such as "Pure Scripts" or "Requests & Routing" based on usage.
- Basic style component layer (`style` class, PascalCase naming): e.g., [Lg](../../ui/Lg/) (design tokens and glassmorphism), [Bg](../../ui/Bg/) (seamless canvas background), [Btn](../../ui/Btn/) (unified button system), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` has no JS exports, only side-effect imports of its own `_.styl` and basic style components
- Interaction and content component layer (`ui` classes, PascalCase naming): reuses base style components and pure JS utility modules, exporting pure function mount interfaces that return an unmount handle or a control collection (for multi-handle tuples, `unmount` is placed last; four or more items return a named object)
- Showcase site assembly layer [site/](../../site/): retains page configuration [site.nt](../../site/site.nt), Pug skeletons, and entry scripts; all generic interactions, primitives, and layouts are sunk into `ui/` or `pkg/`
- Shared demo layout [ui/_demo/](../../ui/_demo/): The `_` prefixed directory is for component `demo/` to reuse sample data generation functions and shared layout styles (e.g. `.DemoRow`, `.DemoCol`, `.DemoMsg`); build and distribution pipelines automatically ignore underscore-prefixed directories

## 2. Scaffold and Directory Structure

- Before creating a new component, check existing components in [ui/](../../ui/) and the [Component Index](./README.md#built-in-components). Reuse or extend existing base capabilities whenever possible.
- First, register the name in [Component Group](../../site/compGroup.js). Run `bun new motionCurve` at the repository root to create a camelCase pure script component. The scaffold generates only `_.js` and `i18n/zh/README.md`. Replace the example function, then verify both the standalone import and the actual caller separately. See [ease](../../ui/ease/) and [textSegment](../../ui/textSegment/) for reference.
- Components with styles and demos use PascalCase naming. Run the following command to generate the complete directory structure.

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
  - Operations and Queries: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events and Unmount: `$on`, `$esc`, `$root`, `$un` (aggregates multiple unmount functions and ensures idempotent cleanup), `$unPush` (collects only function-type optional unmount handles)
- Direct calls to `document.createElement` are prohibited. Use `$rm` or `$clear` when cleaning up or replacing child nodes in dynamic lists; do not rely on `.textContent = ''`, to ensure consistent behavior between browser and headless test environments.
- Components must not make business requests directly. Required interfaces are passed positionally to `init(load, submit)`; callbacks for the same optional feature are passed positionally in a single call to `setXxx(a, b, c)`, registered and unregistered as a group. Demos provide local data; production sites inject their own request callbacks. See the [Component Development Guide](../../skill/webc.md) for a complete example.
- Components that accept external lists or tags must support a `(lang) => ...` loader or provide in-place update handles such as `init(title, item_li)`; independent state is updated via `setActive` to ensure language switching applies changes without a refresh while preserving user interaction state (see [i18n and Documentation Conventions](./i18n.md)).
- Import cross-component dependencies directly using relative paths (e.g., `import '../Btn/_.js'` or `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../pkg/cli/src/cmd/dl.js) and `webc add` will automatically resolve and pass down dependencies.

## 4. Writing Styles and Icons (`ui/<Comp>/_.styl`)

- Follow the [Style and Seamless Design Specification](./styl.md); prefer reusing `Lg` variable tokens and `Btn`/`Badge` class names. Cross-component `@import` is prohibited.

## 5. Writing Standalone Demos and Documentation

- See the [Demos and Debugging Guide](./demo.md) for demo standards. See the [Multilingual and Documentation Standards](./i18n.md) for text entry and README standards.

## 6. Testing and Visual Acceptance

1. Add unit tests for new components in [ui.component.test.js](../../test/ui.component.test.js); when files in the `ui/` directory are added or removed, or when cross-component dependencies change, update [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js), and [cli.test.js](../../test/cli.test.js) accordingly.
2. Run `bun test` to verify component behavior, the two-step build process (`dl` -> `pub`), `add` dependency installation, and showcase site construction.
3. Run `bun dev <Comp>` and `bun dev`, then open `http://127.0.0.1:3000` in a browser to verify desktop (`1280x800`) and mobile (`390x844`).

## 7. Review and Multilingual Translation

- Review for duplicate code and class name conflicts against the [JS Code Style Guide](../../skill/js.md) and [Style and Seamless Design Standards](./styl.md).
- After finalizing the Chinese documentation and text entries, run `bun run tran` to generate the other language versions.
