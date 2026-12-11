# Side Drawer Panel

A glassmorphism slide-out side drawer component, featuring built-in `ui/Scroll` virtual scrolling, overlay dismissal, Esc keyboard shortcut, and mobile swipe-to-dismiss gestures.

## Usage

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Drawer content'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameters

- `dom`: Parent container to mount the drawer node into
- `side`: Slide-out direction. Options: `'left'` (default), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Content render callback; may return a cleanup function
- `onClose`: Callback fired when the drawer is closed

Returns `{ open, close, toggle, isOpen, body, sync, unmount }`.
