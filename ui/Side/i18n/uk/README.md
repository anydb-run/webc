# Side Бічна панель-шухляда

Компонент бічної шухляди з ефектом скла, що висувається; вбудовано віртуальну прокрутку `ui/Scroll`, закриття через затемнення, клавішу Esc та жест пролистання на мобільних пристроях.

## Використання

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Вміст шухляди'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметри

- `dom`: батьківський контейнер для вузла шухляди
- `render(body, close)`: функція зворотного виклику для відображення вмісту; може повертати функцію очищення
- `side`: напрямок висування; можливі значення: `'left'` (за замовчуванням), `'right'`, `'top'`, `'bottom'`
- `onClose`: функція зворотного виклику, що запускається при закритті

Повертає `{ open, close, toggle, isOpen, body, sync, unmount }`.
