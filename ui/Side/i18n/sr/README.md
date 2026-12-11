# Side Панел бочног фиока

Компонента бочног фиока са стакленим ефектом и извлачењем, са уграђеним виртуелним скроловањем `ui/Scroll`, затварањем маском, пречицом на тастеру Esc и затварањем клизањем додиром на мобилним уређајима.

## Употреба

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Садржај фиока'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметри

- `dom`: родитељски контејнер за монтирање чвора фиока
- `side`: правац извлачења, могуће вредности: `'left'` (подразумевано), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: повратна функција за рендеровање садржаја, може да врати функцију за чишћење
- `onClose`: повратна функција која се покреће при затварању

Враћа `{ open, close, toggle, isOpen, body, sync, unmount }`.
