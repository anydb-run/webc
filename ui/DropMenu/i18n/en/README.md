# Dropdown Action Menu

Use the triangle button to expand actions. The menu renders at the browser's top level and can be placed inside a dialog or scrollable list. It collapses automatically when you click outside the menu or scroll the surrounding list.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('More Actions', ['Rename', 'Create Copy'])
```

- `DropMenu` is suited for text-based actions. For a single item, the icon and text are centered together. For multi-item menus, the width is determined by the longest line, and text is left-aligned.
- Each menu item is a `[callback, icon-style-class-name?]` pair. When a class name is provided, you can use `.class-name > .Ico` to set the icon.
- The third parameter is the style class for the trigger button. `DropMenu` uses `BtnIco` by default.
- Call `init(menu name, menu item text list)` in the `$i18n` callback to switch languages. The button and menu share the same accessible name, and no tooltip appears on hover.
- Press the up or down arrow keys to open the menu or move focus, press Enter to execute, and press Esc to collapse and return to the trigger button.
- Call `unmount()` to remove the component and listeners.

## Integration Highlights

First, provide the click callback for each item, then use `init(trigger, label_li)` to set the button and menu item names in the same order. When only the language changes, simply reset the labels. Call `unmount()` on unmount.

## Parameters and Exports

- The default export is `DropMenu(dom, item_li, cls = 'BtnIco')`, which returns `[init, unmount]`. Each item is `[pick, iconClass?]`, and `cls` is the style class name of the trigger button.
- The named export `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` returns `[init, buttons, unmount]`. `panel_cls` appends a class name to the panel, `fit(menu, width, height)` adjusts the floating-layer layout, and `nextRow(buttons, index, delta)` handles directional-key navigation in multi-row grids.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` accepts an already created menu item node and returns `[init, unmount]`. After selection, it first collapses the menu, then calls `onPick(index)`, preserving the original native navigation of the link. For external links, you can directly use [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Use [DropGrid](https://webc.site/zh/ui/DropGrid) for the icon panel, [DropBar](https://webc.site/zh/ui/DropBar) for auto-collapsing buttons, and [DropChoice](https://webc.site/zh/ui/DropChoice) when you need to indicate the current item.
