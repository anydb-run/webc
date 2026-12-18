# લેખના વિષયસૂચિનું માર્ગદર્શન

`Menu` અને `scrollSpy` ના સંયોજન પર આધારિત જમણી બાજુએ તરતા વિષયસૂચિ ઘટક, જે લેખ કન્ટેનરમાંથી `id` ધરાવતા શીર્ષકોને સ્વચાલિત રીતે સ્કેન કરે છે, સ્ક્રોલિંગ સાથે હાઇલાઇટિંગ સમક્રમિત કરે છે અને SSG સ્ટેટિક વિષયસૂચિને સીધા હાઇડ્રેટ કરે છે.

## ઉપયોગના ઉદાહરણો

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR સ્વચાલિત સ્કેનિંગ અને રેન્ડરિંગ
const [setSource, setTitle, unmount] = Toc(aside, 'વિષયસૂચિ', spyScan(article_el))

// SSG સ્ટેટિક હાઇડ્રેશન
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## પેરામીટર અને એક્સપોર્ટ

- ડિફોલ્ટ એક્સપોર્ટ `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` હંમેશા `[[id, label, level, el?], ...]` એરે હોય છે, જે `spyScan` ના આઉટપુટ જેવું છે, અને `[setSource, setTitle, unmount]` પાછું આપે છે; કન્ટેનરમાંથી સ્કેન કરવું હોય તો પહેલાં `spyScan(container)` કૉલ કરવું પડે છે
- નામિત એક્સપોર્ટ `tocHydrate(root, scroll_view = window, offset = 110)`: સ્ટેટિક રેન્ડરિંગના `.Menu.Toc` નોડને સંભાળીને સ્ક્રોલ હાઇલાઇટિંગ બાંધે છે અને અનમાઉન્ટ ફંક્શન પરત કરે છે.
