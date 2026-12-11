# Seamless Silk Soft-Light Canvas Background

Provides a site-wide unified light gray-white silk soft-light background and base typography reset, reusable via `.Bg` for standalone canvas containers.

## Usage Examples

```js
const canvas = $div('Bg')
```

## Style Notes

- In `@layer base`, uniformly set the global sans-serif variable font `t`, smooth scrolling, and font smoothing for `html, :host`, to avoid overriding component-level specificity
- Automatically set the fixed viewport background `svg/bg.svg` and primary ink color `var(--c-ink, #111)` for `html, body`
- Uniformly configure the monospace font `c` for `code, kbd, samp, pre` and the `.Mono` utility class (including `.Mono > input` / `.Mono > textarea`), and enable `font-family: inherit` for form controls
- The style class `.Bg` can be applied directly for background fill on localized sections
