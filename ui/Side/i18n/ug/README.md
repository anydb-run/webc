# Side يان تەرەپ شۇفاتىرا تاختىسى

ئىنكاسلىق شۇشۇق شەكىلدىكى سىيرىلىپ چىقىدىغان يان تەرەپ شۇفاتىرا كومپونېنتى؛ ئىچىگە `ui/Scroll` ۋىرتۇئال سىيرىلىش، ماسكا ئارقىلىق يېپىش، Esc قىسقا كۇنۇپكىسى ۋە يان تەرەپ سۈرۈش ئىشارىتى ئارقىلىق يېپىش ئىقتىدارلىرى قوشۇلغان.

## ئىشلىتىش ئۇسۇلى

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'شۇفاتىرا مەزمۇنى'
  item.onclick = close
  body.append(item)
})

side.open()
```

## پارامېتىرلار

- `dom`：شۇفاتىرا تۈگۈنىنى ئورنىتىدىغان ئاتا-ئانا قۇتىسى
- `side`：سىيرىلىپ چىقىش يۆنىلىشى، تاللىغىلى بولىدۇ: `'left'` (كۆڭۈلدىكى)، `'right'`، `'top'`، `'bottom'`
- `render(body, close)`：مەزمۇننى رېندېرلايدىغان قايتۇرۇش ئىپادىسى، تازىلاش ئىپادىسىنى قايتۇرۇشى مۇمكىن
- `onClose`：يېپىلغاندا قوزغىتىلىدىغان قايتۇرۇش ئىپادىسى

مۇنداق قىممەتلەرنى قايتۇرىدۇ: `{ open, close, toggle, isOpen, body, sync, unmount }`.
