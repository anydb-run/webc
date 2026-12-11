# Lightweight Glassmorphism Floating Bubble Tooltip Component

Mounts four-directional floating tooltip bubbles (top, bottom, left, right) around the trigger element, smoothly appearing on hover, focus, or controlled activation.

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
- `pos`: Pop-up direction, supporting `'top'`, `'bottom'`, `'left'`, `'right'`; defaults to `'top'`
- `cls`: Additional class name appended to the root node
- Returns `[setOpen, unmount]`: `setOpen(open, extra_cls)` for controlled toggling and additional state classes (e.g., `'Done'`); `unmount()` for unmounting and cleanup
