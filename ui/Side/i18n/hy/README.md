# Side Կողային դարակի վահանակ

Ապակե միմետիկ սահող կողային դարակի բաղադրիչ՝ ներկառուցված `ui/Scroll` վիրտուալ սահքով, դիմակով փակմամբ, Esc ստեղնի կարճ հրահանգով և բջջային սահող շարժումներով փակմամբ։

## Օգտագործում

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Դարակի բովանդակություն'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Պարամետրեր

- `dom`՝ դարակի հանգույցը կառուցակցող ծնող տարրը
- `side`՝ սահքի ուղղությունը, հնարավոր արժեքներ՝ `'left'` (ընտրանքային), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`՝ բովանդակության վերարտադրման հետդարձ կանչ, որը կարող է վերադարձնել մաքրման ֆունկցիա
- `onClose`՝ փակման դեպքում գործարկվող հետդարձ կանչ

Վերադարձնում է `{ open, close, toggle, isOpen, body, sync, unmount }`։
