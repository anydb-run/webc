# Expand a floating layer near the trigger button and manage its dismiss timing

Reused by Select, SelectSearch, DropMenu, and InputDate. Pairs with Lg's LgPanel style to unify border, corner radius, background, and shadow. The floating layer uses the browser's top layer to avoid being clipped by scroll containers. Callers are responsible for content, role, trigger events, and focus after opening.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` contains the trigger button `trigger` and the floating layer `menu`. The fourth argument can specify a positioning element; defaults to the button.
- The fifth argument `fit(menu, width, height)` adjusts grid size based on the outer row's width and available height, preferring to display above.
- `isOpen()` queries the state. The trigger element's `aria-expanded` indicates the expanded state, and popover styles can be targeted with `:popover-open`. `position()` repositions after content changes.
- `close()` collapses; `dismiss()` also returns focus to the button. Pressing Esc is equivalent to `dismiss()`. Clicking outside, focus leaving, scrolling the outer container, or resizing the window collapse it.
- `unmount()` collapses and cleans up listeners; the caller removes the node.
