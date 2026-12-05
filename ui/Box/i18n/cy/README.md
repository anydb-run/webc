# Ffenestr fflwch fodi (yn cefnogi masg, botwm cau a chau â Esc)

Haen fflwrio modd gwydr ffrwstlwyd ar gyfer canololi, sy'n cefnogi cynnwys cerdyn addasiedig ac adranfon cau.

## Enghraifft o ddefnydd

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Cynnwys cyfleuad')
  $add(card, title)
  return () => {}
})
```

## Disgrifiad o'r paramedrau

- `render(card, boxClose)`：mewnogi cynnwys y ffenestr bop ac yn gallu dychwelyd clo glanhau
- `dom`：Cylchgron y targed i'w hongian, yn defnyddio `$root()` yn ddiofyn
- Ychwanegir at y nodyn gwreiddiol `.Box` fel enw dosbarth ychwanegol (e.e. `Wide` i ffenestr bopio llydan)
- `onClose`: ymchwil adnabod ar ôl cau'r ffenestr bop-up
- `closable`：A yw'n caniatáu i'r gorchudd, y botwm yn y gornel dde uchaf a `Esc` gau, yn ddiofyn `true`
