# Liquid Glass Dropdown Selector

A custom, purely functional frosted-glass floating dropdown select control, supporting runtime dynamic updates of option labels, keyboard arrow-key navigation, and click-outside-to-close.

## Usage Example

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Returns `{ setVal, getVal, setOpts, unmount }`: set value, get value, dynamically refresh options, and unmount cleanup function
