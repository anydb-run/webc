# Side Panel ng Side Drawer

Glass-mimetic na slide-out side drawer component, na may built-in na `ui/Scroll` virtual scrolling, mask-based pag-close, Esc shortcut key, at mobile slide gesture para sa pag-close.

## Mga Pangunahing Punto sa Pag-integrate

Ipasa ang host at `render(body, close)` para lumikha ng drawer, at tawagin ang `open()` para ipakita ito. Itinatago ng `close()` ang drawer habang pinapanatili ang nilalaman, at isinasagawa rin ang opsyonal na `onClose()`. Sa permanenteng pagtanggal, tawagin ang `unmount()`, na isinasagawa rin ang cleanup logic na ibinalik ng content render function.

## Paggamit

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Nilalaman ng drawer'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Mga Parameter

- `dom`：Parent container kung saan i-mount ang drawer node
- `render(body, close)`：Content render callback; maaaring mag-return ng cleanup function
- `side`：Direksyon ng pag-slide, maaaring `'left'` (default), `'right'`, `'top'`, o `'bottom'`
- `onClose`：Callback na tina-trigger kapag nagsara ang drawer

Magre-return ng `{ open, close, toggle, isOpen, body, sync, unmount }`.
