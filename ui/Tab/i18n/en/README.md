# Tab Switching Component (Supports Seamless Concave Corners and Persistence)

A cross-platform tab bar component that supports pure navigation switching, functional dynamic tabs, and seamless concave-corner tab views with content panels.

## Usage Example

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parameters and Return Values

- `dom`: Mount host node
- `item_li`: Tab configuration array `[[val, label, renderPanel?], ...]`, where `label` supports string or function
- `active_val`: Default selected item value
- `onChange(val)`: Callback on selected item change
- `store_key`: Optional `localStorage` persistence key name
- Returns `[setVal, setLabels, unmount]`: the active toggle function, the in-place label text update function, and the cleanup function.
