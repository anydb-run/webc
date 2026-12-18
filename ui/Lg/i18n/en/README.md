# Liquid Glass Base Material and Design Tokens

Provides site-wide unified `:root` CSS visual and layout variable tokens, along with the `.Lg` semi-transparent liquid glass surface class, enabling hosts to override variables for one-click theme and page-width customization.

## Integration Essentials

Import `./ui/Lg/_.js` at the entry point of glass-material components. Add the `Lg` class directly to the container, or reference the following variables in component styles. Theme overrides should be applied to the corresponding container; no JavaScript callback registration is required.

## Usage Example

```js
const panel = $div('Lg')
```

## General Icons

Use `mask-image` to reference `--ico-chevron` (chevron), `--ico-check` (checkmark), or `--ico-clear` (circular clear), and use `currentColor` to follow the text color. The chevron defaults to pointing right. Set `scale var(--ico-forward-x) 1` to indicate forward; set `scale var(--ico-back-x) 1` to indicate back. Direction follows the nearest `dir="rtl"` or `dir="ltr"` container.

## Built-in Variables and Styles

- Color tokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Surface gradients and title texture: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, plus the unified reusable gradients `--bg-ctl` (glass surface for buttons/selectors), `--bg-err` (alert red), `--bg-hint` (light tint of the theme color), `--bg-lift`/`--bg-lift-hot` (light elevated surface and hover state), `--bg-code` (code background); components now reference them directly via `var(--bg-*)`, no longer writing individual fallback gradients
- Layout and rhythm tokens: `--w-max` (global max container width, default `1360px`), `--pad-x` (`24px` desktop / `16px` mobile), `--sp-sec` (top margin for section headings: `16px` / `14px` mobile), `--nav-top` (sticky sidebar top offset `68px`, automatically switches to `16px` in the collapsed state via `:root.NavHide`)
- `.Lg` provides a translucent frosted-glass background, a thin border, and a top highlight.
- `.LgPanel` provides the border, shadow, and viewport size constraints for the dropdown overlay. `.LgOption` uses Flex to align the option name and supporting text in separate columns.
- `.LgEllipsis` displays single-line text that exceeds the available width with an ellipsis. When placed inside nested Flex containers, set `min-width: 0` on the parent item that needs to shrink.
