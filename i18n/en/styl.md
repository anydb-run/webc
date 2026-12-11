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
- Write standard CSS properties without hand-writing `-webkit-` prefixes; use integer `px` values for pixel sizes whenever possible.
- Use only basic indentation and variables in Stylus; custom functions and complex mixins are prohibited.
- Place component icons in `ui/<Comp>/svg/` and reference them in `_.styl` with relative paths such as `./svg/xxx.svg`; `webc dl` and `webc pub` automatically scan, inline, or extract and deduplicate them.
