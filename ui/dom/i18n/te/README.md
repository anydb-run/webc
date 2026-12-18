# అత్యంత సరళమైన నేటివ్ Web DOM ప్రిమిటివ్ లైబ్రరీ

మూడవ పక్ష ఆధారిత నిర్భరతలు లేని బ్రౌజర్ నేటివ్ DOM ఆపరేషన్లు, ఈవెంట్ బైండింగ్ మరియు ఐడెంపోటెంట్ క్లీనప్ సాధనాల సమితి; చేతితో రాసే బోయిలర్‌ప్లేట్ కోడ్‌కు ప్రత్యామ్నాయంగా, హెడ్‌లెస్ DOM టెస్టింగ్‌తో కూడా అనుకూలంగా ఉంటుంది.

## ఉపయోగ ఉదాహరణ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'నిర్ధారించు')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ఎగుమతి ఇంటర్‌ఫేస్‌లు

- నోడ్ సృష్టి: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)` (స్వయంచాలకంగా `type="button"` సెట్ చేస్తుంది)、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- నోడ్ చదవడం/రాయడం: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ట్రీ ఆపరేషన్లు: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ఈవెంట్లు మరియు క్లీనప్: `$on(el, evt, fn, opt)` (`tap -> click` మ్యాపింగ్ మరియు పాసివ్ స్క్రోల్ లిస్నింగ్‌కు మద్దతు)、`$hub(target, evt, fn)` (`WeakMap + Set` ఆధారంగా లక్ష్య-ఈవెంట్ ఆధారంగా ఒకే నేటివ్ లిస్నర్‌ను పంచుకుని, సంఖ్య శూన్యమైనప్పుడు స్వయంచాలకంగా అన్‌బైండ్ అవుతుంది)、`$esc(fn)`、`un = $un(un_li, onDone)`
