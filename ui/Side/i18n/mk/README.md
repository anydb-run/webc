# Side Панел за странична фиока

Компонента за странична фиока во стаклен стил (glassmorphism) со извлекување, со вградена виртуелна прокрутка преку `ui/Scroll`, затворање со маска, прекубрза комбинација со Esc и затворање со допирни движења на мобилни уреди.

## Употреба

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Содржина на фиоката'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Параметри

- `dom`：Родителски контејнер за прикачување на јазолот на фиоката
- `side`：Направление на извлекување, опции: `'left'` (подразбирано), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`：Повратна функција за рендерирање на содржината, може да врати функција за чистење
- `onClose`：Повратна функција што се активира при затворање

Враќа `{ open, close, toggle, isOpen, body, sync, unmount }`.
