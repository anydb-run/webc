# Modal popup (a’ toirt taic do mhasg, putan dùnaidh agus dùnadh le Esc)

Modal overlay frosted glass airson meadhanachadh, a’ toirt taic do shusbaint cairt shònraichte agus call-back dùnaidh.

## Mar eisimpleir

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'susbaint na rabhaidh')
  $add(card, title)
  return () => {}
})
```

## Mìneachadh nam paramadairean

- `render(card, boxClose)`：a’ ceangal susbaint na h-uinneige pop-up agus a’ tilleadh cearcall glanaidh
- `dom`：an t-ùghdarras ceangail, a’ cleachdadh `$root()` mar roghainn àbhaisteach
- `cls`：ainm-seòrsa a bharrachd a chuirear ris a’ phuing-ìre `.Box` (mar eisimpleir, `Wide` airson taisgeal farsaing)
- an t-ghairm-fhillte fiosrachaidh às dèidh an t-suidheachadh pop-up a dhùnadh
- `closable`: An e ceadaichte a th’ ann an còmhdach, a’ phutain san oisean gu h-àrd air dheis agus `Esc` a chleachdadh airson dùnadh, le `true` mar roghainn àbhaisteach
