# ಅತ್ಯಂತ ಸರಳ ನೇಟಿವ್ Web DOM ಮೂಲಭೂತ ಕ್ರಿಯೆಗಳ ಲೈಬ್ರರಿ

ಯಾವುದೇ ತೃತೀಯ-ಪಕ್ಷ ಅವಲಂಬನೆಗಳಿಲ್ಲದ ಬ್ರೌಸರ್ ನೇಟಿವ್ DOM ಕಾರ್ಯಾಚರಣೆ, ಇವೆಂಟ್ ಬೈಂಡಿಂಗ್ ಮತ್ತು ಪವರ್-ಐಡೆಂಟಿಕ್ ಕ್ಲೀನಪ್ ಉಪಕರಣಗಳ ಸಮೂಹ; ಕೈಯಿಂದ ಬರೆಯುವ ಮಾದರಿ ಕೋಡ್‌ಗೆ ಪರ್ಯಾಯವಾಗಿ, ಹೆಡ್‌ಲೆಸ್ DOM ಪರೀಕ್ಷೆಗಳೊಂದಿಗೆ ಸಾಮರ್ಥ್ಯವೂ ಹೊಂದಿದೆ.

## ಬಳಕೆಯ ಉದಾಹರಣೆ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ನಿಶ್ಚಯಿಸು')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ರಫ್ತು ಮಾಡುವ ಇಂಟರ್‌ಫೇಸ್‌ಗಳು

- ನೋಡ್ ಸೃಷ್ಟಿ: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（ಸ್ವಯಂಚಾಲಿತವಾಗಿ `type="button"` ಸೆಟ್ ಮಾಡುತ್ತದೆ）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- ನೋಡ್ ಓದು-ಬರಹ: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ಟ್ರೀ ರಚನಾ ಕಾರ್ಯಾಚರಣೆಗಳು: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ಇವೆಂಟ್‌ಗಳು ಮತ್ತು ಕ್ಲೀನಪ್: `$on(el, evt, fn, opt)`（`tap -> click` ಮ್ಯಾಪಿಂಗ್ ಮತ್ತು ಪ್ಯಾಸಿವ್ ಸ್ಕ್ರೋಲ್ ಲಿಸನಿಂಗ್‌ಗೆ ಬೆಂಬಲ）、`$hub(target, evt, fn)`（`WeakMap + Set` ಆಧಾರಿತವಾಗಿ, ಗುರಿ-ಇವೆಂಟ್ ಪ್ರಕಾರ ಒಂದೇ ನೇಟಿವ್ ಲಿಸನರ್‌ನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಶೂನ್ಯಕ್ಕೆ ಇಳಿದಾಗ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಅನ್‌ಬೈಂಡ್ ಮಾಡುತ್ತದೆ）、`$esc(fn)`、`un = $un(un_li, onDone)`
