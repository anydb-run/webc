# अत्यंत सरल नेटिव वेब DOM प्रिमिटिव लाइब्रेरी

बिना किसी थर्ड-पार्टी निर्भरता के ब्राउज़र का नेटिव DOM ऑपरेशन, इवेंट बाइंडिंग और इडेम्पोटेंट क्लीनअप टूलसेट, जो हाथ से लिखे बॉयलरप्लेट कोड की जगह लेता है और हेडलेस DOM परीक्षण के साथ संगत है।

## उपयोग का उदाहरण

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'पुष्टि करें')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## एक्सपोर्टेड इंटरफ़ेस

- नोड बनाना: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (स्वचालित रूप से `type="button"` सेट करता है), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- नोड पढ़ना-लिखना: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ट्री ऑपरेशन: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- इवेंट और क्लीनअप: `$on(el, evt, fn, opt)` (`tap -> click` मैपिंग और पैसिव स्क्रॉल लिसनिंग का समर्थन करता है), `$hub(target, evt, fn)` (`WeakMap + Set` पर आधारित, लक्ष्य-आधारित इवेंट के लिए एक ही नेटिव लिसनर साझा करता है और शून्य होने पर स्वचालित रूप से अनबाइंड हो जाता है), `$esc(fn)`, `un = $un(un_li, onDone)`
