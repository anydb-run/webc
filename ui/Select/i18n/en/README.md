# Liquid Glass Dropdown Selector

A custom, purely functional frosted-glass floating dropdown select control, supporting runtime dynamic updates of option labels, keyboard arrow-key navigation, and click-outside-to-close.

## Key Integration Points

Represent an item as `[value, label, meta?]`. When the user makes a selection, `onChange(value)` is triggered. The program calls `setVal(value)` for a silent update by default; pass `setVal(value, true)` when a synchronous notification is needed. `init(opt_li, val?)` synchronously updates the options and the selected value. If the value is omitted, the currently valid selection is retained; otherwise, the first item is selected. Call `unmount()` on unmount.

## Usage Example

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameters and Return Values

- `dom`: The host node to mount to
- `opt_li`: A list of option tuples `[[value, label, meta?], ...]`, where `meta` is de-emphasized auxiliary text on the right (e.g., chapter count), rendered in monospaced digits.
- `val`: The default selected value
- Option nodes carry `data-val` (value), `.OptTxt` (label), and an optional `.OptMeta` (auxiliary text), making it easy to rehydrate via the DOM after cloning.
- `onChange(val)`: Callback triggered on selection change
- `Select(dom, onChange?)` returns `{ init, setVal, getVal, unmount }`. `getVal()` reads the current value; `init` does not trigger `onChange`.
