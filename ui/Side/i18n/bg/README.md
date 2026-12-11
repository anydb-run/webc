# Side Страничен панел на чекмеджето

Компонент за странично издърпващо се чекмедже с ефект на стъкло, вграден виртуален скроллинг чрез `ui/Scroll`, затваряне с маска, клавиш за бързо затваряне Esc и жест за плъзгане при мобилно използване.

## Начин на употреба

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Съдържание на чекмеджето'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметри

- `dom`: Родителски контейнер, към който се прикачва възелът на чекмеджето
- `side`: Направление на издърпване; допустими стойности: `'left'` (по подразбиране), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Обратна връзка за рендериране на съдържанието; може да върне функция за почистване
- `onClose`: Обратна връзка, задействана при затваряне

Връща `{ open, close, toggle, isOpen, body, sync, unmount }`.
