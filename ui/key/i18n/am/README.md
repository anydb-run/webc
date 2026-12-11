# የኪቦርድ ግብዓት ሁኔታ ምርመራ እና የአክሲሰቢሊቲ ማነሳሻ

ለማረም የሚችሉ የግብዓት ኤለመንቶችን የመለየት አገልግሎት እና Enter / Space ኪቦርድ አክቲቬሽን ትስስር ይሰጣል፤ ለተሰጣኩቱ ቁልፎች እና ለመላው ስርዓት የሚሰሩ ኪቦርድ ማጣቀሻዎች ለመጠቀም ይሆናል።

## የመጠቀም ምሳሌ

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## የሚያውጁት ኢንተርፌሶች

- `isEditable(el)`：የተሰጠው ኖድ `INPUT`፣ `TEXTAREA`፣ `SELECT` ወይም ለማረም የሚችል ክልል መሆኑን ይመርምራል
- `onKeyTap(el, fn)`：ለጠፈር ያልሆኑ የቁልፍ ኖዶች `Enter` እና `Space` ቁልፎችን ማነሳሻ ይስራል፤ የትስስሩን የሚያቋርጥ ፋንክሽን ይመልሳል
