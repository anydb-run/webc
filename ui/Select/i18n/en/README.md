# Lightweight Native Dropdown Selector

A lightweight dropdown control that overlays a neutral glassmorphism label on a transparent native `select`, delivering a native popup experience on both desktop and mobile.

## Usage Example

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameters and Return Values

- `dom`: The host node to mount to
- `opt_li`: The options list, supporting either a string array or a `[value, label]` 2D array
- `val`: The default selected value
- `onChange(val)`: Callback triggered on selection change
- Returns `[setVal, getVal, unmount]`: Functions for setting the value, getting the value, and unmount cleanup
