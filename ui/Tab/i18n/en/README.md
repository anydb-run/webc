# Tab Switching Component (Supports Seamless Concave Corners and Persistence)

Cross-platform tab bar component supporting pure navigation switching, custom tab rendering, and a seamless concave-corner tab view with content panels.

When you only need a short underline tab bar, use [TabLine](https://webc.site/zh/ui/TabLine). Both share the selection state and keyboard operations. Left/Right arrow keys cycle through tabs, and `Home` and `End` move to the first/last.

## Integration Key Points

Each item must provide at least a value and a label. Pass `renderPanel(panel)` and `labelRender(button)` when custom content is needed. `setVal(value)` triggers `onChange(value)` by default on value changes; use `setVal(value, false)` to sync the UI only. Call `unmount()` when unmounting.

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
- `item_li`: tab configuration array `[[val, label, renderPanel?, labelRender?], ...]`, where `label` is always a string and `labelRender(btn)` mounts custom content inside the button
- `active_val`: Default selected item value
- `onChange(val)`: Callback on selected item change
- `store_key`: Optional `localStorage` persistence key name
- The sixth parameter `lazy` defaults to `false`. When set to `true`, `renderPanel` is only executed the first time a panel is selected. Switching away and then returning will preserve any content that has been entered. For asynchronous loading, the panel callback can directly return the cleanup function from [lazyMount](../lazyMount/).
- Returns `[setVal, setLabels, unmount]`: a function for actively switching tabs, a function `setLabels([label, ...])` for updating tab text by position, and a cleanup function
