# மிக எளிய நேட்டிவ் Web DOM அடிப்படைக் கருவிநூலகம்

மூன்றாம் தரப்பு சார்புகள் எதுவுமின்றி உலாவியின் நேட்டிவ் DOM செயல்பாடுகள், நிகழ்வு இணைப்புகள் மற்றும் ஐடெம்போட்டன்ட் துடைப்பு ஆகியவற்றின் கருவித்தொகுப்பு; கையால் எழுதும் போயிலர்பிளேட் குறியீட்டுக்கு மாற்றாக அமைந்து, ஹெட்லெஸ் DOM சோதனைகளுடனும் இணக்கமாக இயங்கும்.

## பயன்பாட்டு எடுத்துக்காட்டு

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'உறுதிப்படுத்து')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ஏற்றுமதி இடைமுகங்கள்

- நோடு உருவாக்கம்: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (தானாகவே `type="button"` அமைக்கும்), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- நோடு வாசிப்பு/எழுத்து: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- மரக் கட்டமைப்பு செயல்பாடுகள்: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- நிகழ்வுகள் மற்றும் துடைப்பு: `$on(el, evt, fn, opt)` (`tap -> click` பொருத்தம் மற்றும் பாசிவ் ஸ்க்ரோல் கேட்பான்களை ஆதரிக்கும்), `$hub(target, evt, fn)` (`WeakMap + Set` அடிப்படையில் ஒவ்வொரு இலக்கு நிகழ்வுக்கும் ஒரே நேட்டிவ் கேட்பானைப் பகிர்ந்துகொண்டு, எண்ணிக்கை பூஜ்யமாகும்போது தானாகவே பிணைப்பை நீக்கும்), `$esc(fn)`, `un = $un(un_li, onDone)`
