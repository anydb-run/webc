# A list with priority levels and an action menu

Displayed from highest to lowest priority; items with the same priority retain their original order. This is ideal for placing the current account or primary contact information on the first line. The original list will not be modified.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Select'])
  }
)
```

`render(item, { row, tools, menu, un_li })` is executed once per data item. Mount the main content to `row`, and avatars or extra buttons to `tools`. The tools area is automatically omitted when it is empty.

`menu([[pick, iconClass?], ...])` uses [DropMenu](https://webc.site/zh/ui/DropMenu); after a selection is made, it calls `pick(trigger)`. The returned `init(title, label_li)` can update the text in place. Add extra listeners and child component cleanup functions to `un_li`; when leaving the page, call `unmount()`.

## Parameters and Exports

`ManageList(dom, item_li, priority, render)` returns an unmount function.

- `dom` is the mount container, `item_li` is the original data array, and `priority(item)` returns a numeric priority. Items are sorted stably from high to low, and the original array is not mutated.
- `render(item, context)` creates content for each data item. `context` contains `row`, `tools`, `menu`, and `un_li`. `row` is the main row node, `tools` is the tools area node, and `un_li` collects listeners and cleanup functions for child components.
- `menu(action_li)` creates an action menu. Each item in `action_li` is `[pick, iconClass?]`, and it returns the DropMenu initialization function `init(title, label_li)`.
