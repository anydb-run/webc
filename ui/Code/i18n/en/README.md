# Light-themed code display container with one-click copy

Code blocks and single-line command boxes with a light micro-gradient glass aesthetic, featuring a built-in `Copy` icon button.

## Usage examples

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameters and return values

- `dom`: The host node to mount to
- `textGet`: A code string or a getter function that returns a string `() => string`
- `lang`: Optional language identifier
- `inline`: Whether to enable the compact single-line command mode, default `false`
- Returns `[setText, unmount]`: The content update function and the unmount/cleanup function
