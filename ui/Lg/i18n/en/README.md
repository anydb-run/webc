# Liquid Glass Base Material and Design Tokens

Provides a site-wide unified `:root` CSS design variable token and the `.Lg` semi-transparent liquid glass surface class, allowing hosts to override variables for custom themes.

## Usage Example

```js
const panel = $div('Lg')
```

## Built-in Variables and Styles

- Color tokens: `--c-ink`, `--c-title`, `--c-txt`, `--c-sub`, `--c-muted`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`, `--c-line-h`
- Surface gradients: `--bg-glass`, `--bg-card`, `--bg-card-h`, `--bg-pop`, `--bg-code`, `--bg-main`, `--bg-err`
- Shadows and fonts: `--sh-in`, `--sh-card`, `--sh-pop`, `--font-mono`
- Style class `.Lg`: semi-transparent frosted glass background, thin border, and a top inner highlight
