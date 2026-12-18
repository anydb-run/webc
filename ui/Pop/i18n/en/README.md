# Lightweight Glassmorphism Floating Bubble Tooltip Component

The tooltip can be placed above, below, to the left, or to the right of the trigger element. It appears on mouse hover or keyboard focus, and hides when you move the mouse away after clicking. To keep the tooltip visible or interact with its content, call `setOpen(true)`; when you're done, call `setOpen(false)` to unpin it.

## Key Integration Points

Two rendering functions are required, one for creating the trigger area and the other for the bubble content. Both can return a cleanup function. For manual control, use `setOpen(true, cls)` to open and apply state styles, `setOpen(false)` to close, and `unmount()` to release both areas.

## Usage Example

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameters & Return Values

- `dom`: The host node to mount onto
- `triggerRender(trig)`: Mounts the trigger area content and can return a cleanup function
- `popRender(tip)`: Mounts the bubble content and can return a cleanup function
- `pos`: popup direction, supports `'top'`, `'bottom'`, `'left'`, `'right'`, defaults to `'top'`. When `'start'` or `'end'` is used, the bubble automatically flips sides according to the page's writing direction.
- `cls`: Additional class name appended to the root node
- Returns `[setOpen, unmount]`: `setOpen(open, extra_cls)` for controlled toggling and additional state classes (e.g., `'Done'`); `unmount()` for unmounting and cleanup
