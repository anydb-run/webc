# Side Панэль бакавага выцяжнага шафы

Кампанент бакавага выцяжнага шафы з эфектам шкла, з убудаванай віртуальнай пракруткай `ui/Scroll`, закрыццём праз маску, гарачай клавішай Esc і закрыццём жэстам слайда на мабільных прыладах.

## Выкарыстанне

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Змест выцяжнага шафы'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметры

- `dom`: бацькоўскі кантэйнер для вузла выцяжнага шафы
- `side`: напрамак выцягвання; магчымыя значэнні: `'left'` (па змаўчанні), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: зваротны выклік для рэндэрынгу зместу; можа вяртаць функцыю ачысткі
- `onClose`: зваротны выклік, які спрацоўвае пры закрыцці

Вяртае `{ open, close, toggle, isOpen, body, sync, unmount }`.
