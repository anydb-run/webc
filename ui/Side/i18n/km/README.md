# Side ផ្ទាំងទាញចេញចំហៀង

សមាសភាគផ្ទាំងទាញចេញចំហៀងបែបកញ្ចក់ ដែលរអិលចេញ រួមបញ្ចូល `ui/Scroll` រំកិលនិម្មិត និងការបិទដោយចុចលើផ្ទៃគម្រប គ្រាប់ចុចផ្លូវកាត់ Esc និងការបិទដោយកាយវិការអូសលើឧបករណ៍ចល័ត។

## ការប្រើប្រាស់

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'មាតិកាផ្ទាំងទាញចេញ'
  item.onclick = close
  body.append(item)
})

side.open()
```

## ប៉ារ៉ាម៉ែត្រ

- `dom`៖ ធាតុមេដែលដាក់ណូដផ្ទាំងទាញចេញ
- `side`៖ ទិសដៅរំកិលចេញ អាចជ្រើស `'left'`（លំនាំដើម）、`'right'`、`'top'`、`'bottom'`
- `render(body, close)`៖ អនុគមន៍ហៅត្រឡប់សម្រាប់បង្ហាញមាតិកា អាចត្រឡប់អនុគមន៍សម្អាត
- `onClose`៖ អនុគមន៍ហៅត្រឡប់ដែលកេះពេលបិទ

ត្រឡប់ `{ open, close, toggle, isOpen, body, sync, unmount }`។
