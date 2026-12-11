# Liquid Glass Base Material and Design Tokens

Provides site-wide unified `:root` CSS visual and layout variable tokens, along with the `.Lg` semi-transparent liquid glass surface class, enabling hosts to override variables for one-click theme and page-width customization.

## Usage Example

```js
const panel = $div('Lg')
```

## Built-in Variables and Styles

- Color tokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Surface gradients and heading texture: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Layout and rhythm tokens: `--w-max` (global max container width, default `1360px`), `--inset-x` (optical inset compensation for capsules/sidebars, `21px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (top spacing above section headings, `16px` / mobile `14px`), `--nav-top` (sticky sidebar top offset, `68px`; auto-switches to `16px` when `:root.NavHide` is in collapsed state)
- Style class `.Lg`: semi-transparent frosted glass background, thin border, and a top inner highlight
