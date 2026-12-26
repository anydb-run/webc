# Style and Seamless Design Guidelines

Build on the [Lg](../../ui/Lg/) design tokens, the [Bg](../../ui/Bg/) seamless canvas, and the [Btn](../../ui/Btn/) button system. Keep styles simple and reusable, and do not repeatedly hand-write gradients and sizes.

## 1. Reuse Base Style Components and Variable Tokens

- For colors, gradients, and layout parameters reused across multiple places, prioritize the core variables defined concisely in `:root` with `Lg` (with fallback defaults to support standalone preview of individual components); local visual values used by a single component should be written directly in the component's `_.styl`:
  - Color hierarchy: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Accents and feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Surfaces and headings: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layout rhythm: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Standardize button styles by using `import '../Btn/_.js'` in JS and reusing its class names. Do not rewrite button sizes or backgrounds in business components or `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: regular, primary, and warning buttons
  - `.BtnC`: `44x44px` circular floating tool button (shared by `Back`, `I18nBtn`, and `SearchBtn`)
  - `.BtnIco`: `32x32px` inline icon button (automatically applies `flex-shrink: 0` to prevent squeezing and wrapping)
- For page or standalone-component debug backgrounds, uniformly reuse the seamless silk soft-light canvas via JS `import '../Bg/_.js'`; do not copy and paste gradient backgrounds.

## 2. Scoping and Class-Name Conflict Prevention

- Write all styles under the component's own root class name (such as `.Card`, `.Tab`, or `.Box`).
- Class names of child elements inside a component must never match another component's root class name, to prevent style bleed when components are mounted together:
  - The `Box` popup content shell uses `.BoxCard`, avoiding a name clash with the `Card` component's `.Card`
  - The `Tab` tab bar uses `.TabNav`, avoiding a name clash with the `Nav` component's `.Nav` (to avoid inheriting `pointer-events: none`)
  - `Scroll` demo items use `.Item`, avoiding a name clash with `.Card`
- Do not use cross-component `@import` in `_.styl` or `demo/_.styl`; bring in dependent styles uniformly through JS `import '../Other/_.js'`.

## 3. Seamless Liquid Glass Design Details

- Eliminate nested large white boxes: lay content out directly on the `Bg` fluid canvas, avoiding heavy white large panels and full-width white bar top headers.
- Dropdown menus use the custom frosted-glass overlay `.SelMenu` from [Select](../../ui/Select/) to avoid directly invoking the browser's native black-framed `<select>` menu, which would break the visual quality.
- Mobile and alignment details:
  - In the search popup, keep the list container `.CardLi` and the top input field `.SearchHead` aligned with zero deviation along their left and right edges
  - On mobile, align the search popup toward the top to avoid the soft keyboard, and keep the input font size no smaller than `16px` to prevent automatic iOS zoom
  - Grids automatically collapse to a single column on narrow screens, ensuring the page satisfies `scrollWidth <= innerWidth`

## 4. Requirements for Writing Stylus, Fonts, and Resources

- Do not set `font-family` in regular components or in the `.styl` files under `demo/`; site-wide online variable fonts are uniformly injected via the `css:` field in [site.nt](../../site/site.nt) (by default loading the sans-serif `t` and monospace `c` fonts from the `18s` font package). [Bg](../../ui/Bg/) uniformly sets the global font, form-control font inheritance, and the `.Mono` monospace utility class via `@layer base` (for monospace display or input, consistently apply the `Mono` class or use `<code>`/`<pre>`).
- Write standard CSS properties and do not manually add `-webkit-` prefixes; use `px` exclusively for style length units (do not use units such as `rem`, `em`, `pt`, or `cm`; percentages `%` and viewport units `dvh`/`vw` are exempt), keeping pixel values as integers where possible; `bun i` automatically installs a git `pre-commit` hook that checks modified `.styl`/`.css` files on commit and flags any disallowed units.
- Use only basic indentation and variables in Stylus; custom functions and complex mixins are prohibited.
- Generic chevron, checkmark, and circular clear icons are provided by `Lg`, using `var(--ico-chevron)`, `var(--ico-check)`, and `var(--ico-clear)` respectively. Adjust direction, size, and color via CSS. Arrows default to right-facing; back and forward buttons require RTL layout adaptation.
- Static icons go in `ui/<Comp>/svg/`; demo-only icons go in `demo/svg/`. Styles reference files via `url('./svg/name.svg')`. Colored icons use `background-image`; icons that follow text color use `mask-image` with `background-color currentColor`. JS only toggles class names or dynamic geometry parameters.

## 5. SVG Compression & Distribution

- Running `bun i` in this repo auto-installs the `pre-commit` hook. On commit, SVGO compresses only staged SVGs, preserving element IDs and standalone paths. If the same file also has unstaged changes, the hook updates only the staging area. SVGO does not run during development, build, or browser runtime.
- Reference SVG files directly—no hand-written Base64 or escaping. Build tools inline graphics as text Data URLs, escaping `#` in colors, `%` in dimensions, and similar characters, while preserving the `#id` fragment after the filename.
- `webc dl` preserves SVG files and relative paths. `webc pub` inlines graphics used exclusively by a single component into that component's styles. When multiple components reference the same graphic, a shared `svg/<hash>.js` is generated and imported by the relevant components.
- The online site inlines SVGs up to 4 KiB by default; larger graphics are output as separate files. Repeated inline graphics are reused via CSS variables. The offline app bundles graphics into `app.js`.
