# Sgrùdadh staid ionntraidh clàr-bhriogha agus trigeadh ruigsinneachd

Tha e a' toirt seachad co-dhùnadh air eileamaidean ionntroide in-atharrachaidh agus ceangal gnìomhachaidh Enter / Space air an clàr-bhriogha, airson putanan gnàthaichte agus iuchraichean goirid coitcheann.

## Eisimpleir cleachdaidh

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eadar-aghaidhean às-mhalairt

- `isEditable(el)`：Co-dhùnaidh a bheil an nód na `INPUT`, `TEXTAREA`, `SELECT` no raon in-atharrachaidh
- `onKeyTap(el, fn)`：Ceanglaicheas e trigeadh iuchraichean `Enter` agus `Space` ri nód nach e putan tùsail a th' ann, agus tilleas e gnìomh airson an ceangal a bhriseadh
