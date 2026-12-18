# Side Drawer Panel

A glassmorphism slide-out side drawer component, featuring built-in `ui/Scroll` virtual scrolling, overlay dismissal, Esc keyboard shortcut, and mobile swipe-to-dismiss gestures.

## Key Integration Points

Pass in the host and `render(body, close)` to create a drawer, then call `open()` to display it. `close()` hides the drawer while retaining its content; an optional `onClose()` runs afterward. To permanently remove it, call `unmount()`, which also executes the cleanup logic returned by the content rendering function.

## Usage

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Drawer content'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameters

- `dom`: Parent container to mount the drawer node into
- `render(body, close)`: Content render callback; may return a cleanup function
- `side`: Slide-out direction. Options: `'left'` (default), `'right'`, `'top'`, `'bottom'`
- `onClose`: Callback fired when the drawer is closed

Returns `{ open, close, toggle, isOpen, body, sync, unmount }`.
