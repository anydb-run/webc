# Tesbîtkirina rewşa têketina klavyeyê û çalakkirina aksesîblî

Tesbîtkirina hêmanên têketinê yên sererastbar û girêdana çalakkirina bi klavyeya Enter / Space peyda dike, ji bo bikaranîna bişkojkên xwerûkirî û kurtkirinên klavyeyê yên giştî.

## Mînaka bikaranînê

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Navberên derxistinê

- `isEditable(el)`: Tesbîtk dike ka nodek `INPUT`, `TEXTAREA`, `SELECT` an herêmeke sererastbar e
- `onKeyTap(el, fn)`: Ji bo nodeyên bişkojkên ne-destpêkî çalakkirina bi klavyeyên `Enter` û `Space` girêdide û fonksiyona rakirina girêdanê vedigere
