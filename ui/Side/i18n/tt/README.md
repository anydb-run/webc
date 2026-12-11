# Side Ян төргәк панеле

Шешә кебек күренешле, шылып чыга торган ян төргәк компоненты; эчендә `ui/Scroll` виртуаль скролл, маскалап ябу, Esc тиз клавишасы һәм мобиль җайланмаларда шылып ябу гесты бар.

## Куллану

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Төргәк эчтәлеге'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметрлар

- `dom`: төргәк төенен урнаштыручы ата контейнер
- `side`: шылып чыгу юнәлеше; мөмкин: `'left'` (килешелгән), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: эчтәлекне рендерлау колбэчы; чистарту функциясен кайтара ала
- `onClose`: ябылганда эшкәртелә торган колбэк

`{ open, close, toggle, isOpen, body, sync, unmount }` кыйммәтен кайтара.
