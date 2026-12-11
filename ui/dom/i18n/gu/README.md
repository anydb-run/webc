# અત્યંત સરળ નેટિવ વેબ DOM પ્રિમિટિવ લાઇબ્રેરી

શૂન્ય તૃતીય-પક્ષ નિર્ભરતા સાથેનું બ્રાઉઝર નેટિવ DOM ઓપરેશન, ઇવેન્ટ બાઇન્ડિંગ અને આઇડેમ્પોટન્ટ સફાઈ માટેનું ટૂલસેટ, જે હાથે લખાતા બોઈલરપ્લેટ કોડનો વિકલ્પ છે અને હેડલેસ DOM ટેસ્ટિંગ સાથે સુસંગત છે.

## ઉપયોગનું ઉદાહરણ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'નિશ્ચિત કરો')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## એક્સપોર્ટ કરેલા ઇન્ટરફેસ

- નોડ સર્જન: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（સ્વચાલિત રીતે `type="button"` સેટ કરે છે）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- નોડ વાંચન/લેખન: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ટ્રી-આધારિત ઓપરેશન: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ઇવેન્ટ અને સફાઈ: `$on(el, evt, fn, opt)`（`tap -> click` મેપિંગ અને પેસિવ સ્ક્રોલ લિસનિંગને સપોર્ટ કરે છે）、`$hub(target, evt, fn)`（`WeakMap + Set` પર આધારિત, લક્ષ્ય ઇવેન્ટ પ્રમાણે એક જ નેટિવ લિસનર શેર કરે છે અને ગણતરી શૂન્ય થતાં સ્વચાલિત રીતે અનબાઇન્ડ કરે છે）、`$esc(fn)`、`un = $un(un_li, onDone)`
