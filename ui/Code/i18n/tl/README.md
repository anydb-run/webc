# Container para sa Light-Mode Code Display at One-Click Copy

Light-mode na code block at single-line command box na may subtle gradient at glass-like texture, na may built-in na `Copy` icon copy button.

## Halimbawa ng Paggamit

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Mga Parameter at Mga Return Value

- `dom`: host node kung saan i-mount
- `text`: Paunang string ng code, na i-a-update sa lugar gamit ang `setText(text)` sa susunod
- `lang`: opsyonal na language identifier
- `inline`: kung i-e-enable ang single-line compact command mode, default ay `false`
- Nagbabalik ng `[setText, unmount]`: content update function at unmount cleanup function
