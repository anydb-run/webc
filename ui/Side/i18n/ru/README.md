# Side — боковая выдвижная панель

Выдвижная боковая панель с эффектом матового стекла; включает виртуальную прокрутку `ui/Scroll`, закрытие по клику на подложку, горячую клавишу Esc и жест свайпа на мобильных устройствах.

## Использование

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Содержимое панели'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметры

- `dom`: родительский контейнер для узла панели
- `side`: направление выдвижения, допустимые значения: `'left'` (по умолчанию), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: обратный вызов рендеринга содержимого; может возвращать функцию очистки
- `onClose`: обратный вызов, вызываемый при закрытии

Возвращает `{ open, close, toggle, isOpen, body, sync, unmount }`.
