# Side Flanka tirkesta panelo

Vitro-stila glitebla flanka tirkesta komponanto, kun enkonstruita virtuala rulado per `ui/Scroll`, maska fermado, klavokombino Esc kaj glita gestfermo por moveblaj aparatoj.

## Uzo

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Enhavo de la tirkesto'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametroj

- `dom`：la gepatra ujo por monti la tirkestan nodon
- `render(body, close)`：rendera revenkrio por la enhavo, kiu povas redoni purigan funkcion
- `side`：la direkto de elglitado, elektebla kiel `'left'` (defaŭlta), `'right'`, `'top'` aŭ `'bottom'`
- `onClose`：revenkrio ekzekutata ĉe fermo

Returnas `{ open, close, toggle, isOpen, body, sync, unmount }`.
