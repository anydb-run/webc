# Side Panel ng Side Drawer

Glass-mimetic na slide-out side drawer component, na may built-in na `ui/Scroll` virtual scrolling, mask-based pag-close, Esc shortcut key, at mobile slide gesture para sa pag-close.

## Paggamit

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Nilalaman ng drawer'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Mga Parameter

- `dom`：Parent container kung saan i-mount ang drawer node
- `side`：Direksyon ng pag-slide, maaaring `'left'` (default), `'right'`, `'top'`, o `'bottom'`
- `render(body, close)`：Content render callback; maaaring mag-return ng cleanup function
- `onClose`：Callback na tina-trigger kapag nagsara ang drawer

Magre-return ng `{ open, close, toggle, isOpen, body, sync, unmount }`.
