# Style and Seamless Design Guidelines

Based on the [Lg](../../../ui/Lg/) design tokens, [Bg](../../../ui/Bg/) seamless canvas, and [Btn](../../../ui/Btn/) button system, keep styles concise and reusable—do not hand-write gradients or dimensions redundantly.

## 1. Reuse Base Style Components and Variable Tokens

- For colors, gradients, and layout parameters reused across multiple locations, prefer the core variables defined concisely in `:root` by `Lg` (with fallback defaults to support standalone component previews); local visual values used by a single component are written directly in that component's `_.styl`:
  - Color hierarchy: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Emphasis and feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Surfaces and headings: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layout rhythm: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Button styles are uniformly imported in JS via `import '../Btn/_.js'` with class-name reuse; do not override button sizes or backgrounds in business components or `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: regular, primary, and warning buttons
  - `.BtnC`: `44x44px` circular floating action button (shared by `Back`, `I18nBtn`, and `SearchBtn`)
  - `.BtnIco`: `32x32px` inline icon button (automatically applies `flex-shrink: 0` to prevent squeezing and wrapping)
- For page or single-component debug backgrounds, uniformly reuse the seamless silk soft-light canvas via JS `import '../Bg/_.js'`; do not copy-paste gradient backgrounds.

## 2. Scope and Class Name Conflict Prevention

- Write all styles under the component's own root class name (e.g., `.Card`, `.Tab`, `.Box`).
- Internal sub-element class names must not share names with other components' root class names, to prevent style bleed when components are composed together:
  - The `Box` modal content wrapper uses `.BoxCard`, which does not conflict with `.Card` from the `Card` component
  - The `Tab` tab bar uses `.TabNav`, which does not conflict with `.Nav` from the `Nav` component (to avoid inheriting `pointer-events: none`)
  - The `Scroll` demo items use `.Item`, which does not conflict with `.Card`
- Do not use cross-component `@import` in `_.styl` or `demo/_.styl`; dependency styles are automatically included via JS `import '../Other/_.js'`.

## 3. Seamless Liquid Glass Design Details

- Eliminate nested white-box containers: lay out content directly on the `Bg` fluid canvas, avoiding heavy white panels and full-width white top bars.
- Dropdown menus use the custom frosted-glass overlay `.SelMenu` from [Select](../../../ui/Select/), avoiding the browser's native black-bordered `<select>` menu that would break the visual quality.
- Mobile and alignment details:
  - In the search popup, the list container `.CardLi` and the top input field `.SearchHead` maintain zero-offset alignment on both left and right edges
  - On mobile, the search popup aligns to the top to avoid the soft keyboard; the input font size must be at least `16px` to prevent iOS auto-zoom
  - On narrow screens, grids automatically collapse to a single column, ensuring the page's `scrollWidth <= innerWidth`

## 4. Stylus, Font, and Resource Authoring Requirements

- Do not set `font-family` in `.styl` files for regular components or under `demo/`; site-wide online variable fonts are uniformly injected via the `css:` field in [site.nt](../../../site/site.nt) (by default loading the `t` sans-serif and `c` monospace faces from the `18s` font package). [Bg](../../../ui/Bg/) uses `@layer base` to set the global font, form-control font inheritance, and the `.Mono` monospace utility class uniformly (apply the `Mono` class or use `<code>`/`<pre>` for any monospace display or input).
- Write standard CSS properties without hand-adding `-webkit-` prefixes; all style length units must use `px` (`rem`, `em`, `pt`, `cm`, etc. are prohibited—percentage `%` and viewport units `dvh`/`vw` are the exceptions); prefer integer pixel values. `bun i` automatically installs a Git `pre-commit` hook that checks modified `.styl`/`.css` files at commit time and flags disallowed units.
- Stylus uses only basic indentation and variables; custom functions and complex mixins are prohibited.
- Common chevron arrows, checkmarks, and circular clear icons are provided by `Lg`, accessed via `var(--ico-chevron)`, `var(--ico-check)`, and `var(--ico-clear)` respectively. Use CSS to adjust direction, size, and color. Arrows default to pointing right; back and forward buttons must adapt to right-to-left layouts.
- Static icons go in `ui/<Comp>/svg/`; demo-only icons go in `demo/svg/`. Reference them in styles via `url('./svg/name.svg')`. Use `background-image` for colored icons, and `mask-image` with `background-color currentColor` for icons that change color with text. JS should only toggle class names or dynamic geometric parameters.

## 5. SVG Compression and Distribution

- Running `bun i` in this repository automatically installs a `pre-commit` hook. On commit, SVGO compresses only staged SVG files while preserving element IDs and standalone paths. If a file also has unstaged modifications, the hook updates only the staged area. SVGO is not executed during development, builds, or browser runtime.
- Reference SVG files directly without manually writing Base64 or escaping. The build tool encodes inlined graphics as text Data URLs, escaping characters such as `#` in colors and `%` in dimensions, while preserving the `#id` suffix after the filename.
- `webc dl` preserves SVG files and relative paths. `webc pub` inlines graphics used exclusively by a single component into that component's styles. When multiple components reference the same graphic, a shared `svg/<hash>.js` is generated and imported by the relevant components.
- Online sites inline SVGs up to 4 KiB by default; larger graphics are emitted as separate files. Duplicated inlined graphics are reused via CSS variables. Offline apps bundle graphics into `app.js`.
