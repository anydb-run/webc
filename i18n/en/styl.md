# Style and Seamless Design Guidelines

Build on the [Lg](../../ui/Lg/) design tokens, the [Bg](../../ui/Bg/) seamless canvas, and the [Btn](../../ui/Btn/) button system. Keep styles simple and reusable, and do not repeatedly hand-write gradients and sizes.

## 1. Reuse Base Style Components and Variable Tokens

- For colors, gradients, border radii, and shadows, prefer the CSS variables defined by `Lg` in `:root` (with fallback defaults to support standalone preview of individual components):
  - Text and hairlines: `var(--c-ink, #111)`, `var(--c-title, #222)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-muted, #777)`, `var(--c-line, #00000014)`
  - Accents and feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Glass surfaces: `var(--bg-glass)`, `var(--bg-card)`, `var(--bg-pop)`, `var(--bg-code)`, `var(--sh-in)`, `var(--sh-card)`, `var(--sh-pop)`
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
- Use the custom frosted-glass overlay `.Menu` from [Select](../../ui/Select/) for dropdown menus, avoiding the browser's native black-framed `<select>` menu popping up directly and ruining the visual quality.
- Mobile and alignment details:
  - In the search popup, keep the list container `.CardLi` and the top input field `.SearchHead` aligned with zero deviation along their left and right edges
  - On mobile, align the search popup toward the top to avoid the soft keyboard, and keep the input font size no smaller than `16px` to prevent automatic iOS zoom
  - Grids automatically collapse to a single column on narrow screens, ensuring the page satisfies `scrollWidth <= innerWidth`

## 4. Stylus and Asset Authoring Requirements

- Write standard CSS properties without hand-writing `-webkit-` prefixes; use integer `px` values for pixel sizes whenever possible.
- Use only basic indentation and variables in Stylus; custom functions and complex mixins are prohibited.
- Place component icons in `ui/<Comp>/svg/` and reference them in `_.styl` with relative paths such as `./svg/xxx.svg`; `webc dl` and `webc pub` automatically scan, inline, or extract and deduplicate them.
- Core structures and active states targeting Lynx must not depend on Web-only selectors such as `:has()`, `::backdrop`, or `::-webkit-scrollbar`.
