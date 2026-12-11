# Side Бүйір тартпа панелі

Шыны эффектісіне ие сырғып шығатын бүйір тартпа компоненті; ішінде `ui/Scroll` виртуалды айналдыру, маска арқылы жабу, Esc пернесі және мобильді құрылғылардағы сырғытуgestures арқылы жабу функциялары бар.

## Қолдану

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Тартпа мазмұны'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметрлер

- `dom`: тартпа түйіні бекітілетін ата-ана контейнері
- `side`: сырғып шығу бағыты; `'left'` (қалыпты), `'right'`, `'top'`, `'bottom'` нұсқаларының бірі
- `render(body, close)`: мазмұнды салу кері байланысы; тазарту функциясын қайтара алады
- `onClose`: жабылғанда іске қосылатын кері байланыс

`{ open, close, toggle, isOpen, body, sync, unmount }` нысанын қайтарады.
