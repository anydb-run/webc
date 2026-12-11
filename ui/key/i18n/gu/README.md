# કીબોર્ડ ઇનપુટ સ્થિતિનું નિર્ધારણ અને એક્સેસિબિલિટી ટ્રિગર

કસ્ટમ બટનો અને ગ્લોબલ શોર્ટકટ કીઓ માટે સંપાદનીય ઇનપુટ એલિમેન્ટ્સનું નિર્ધારણ તથા Enter / Space કીબોર્ડ એક્ટિવેશન બાઇન્ડિંગ પૂરું પાડે છે.

## ઉપયોગનું ઉદાહરણ

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## એક્સપોર્ટ ઇન્ટરફેસ

- `isEditable(el)`：નોડ `INPUT`, `TEXTAREA`, `SELECT` અથવા સંપાદનીય વિસ્તાર છે કે નહીં તે નિર્ધારિત કરે છે
- `onKeyTap(el, fn)`：નોન-નેટિવ બટન નોડ્સ માટે `Enter` અને `Space` કી ટ્રિગર બાઇન્ડ કરે છે અને અનબાઇન્ડ ફંક્શન પાછું આપે છે
