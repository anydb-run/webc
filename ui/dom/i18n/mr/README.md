# अत्यंत साधे नेटिव्ह वेब DOM प्रिमिटिव्ह लायब्ररी

तृतीय-पक्ष अवलंबनांशिवाय ब्राउझर-नेटिव्ह DOM ऑपरेशन्स, इव्हेंट बाइंडिंग आणि आयडेम्पॉटेंट क्लीनअप यांचा टूलसेट; हाताने लिहिलेल्या बॉयलरप्लेट कोडची जागा घेतो आणि हेडलेस DOM चाचण्यांशी सुसंगत आहे.

## वापराचे उदाहरण

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'निश्चित करा')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## एक्सपोर्ट केलेले इंटरफेस

- नोड निर्मिती: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (स्वयंचलितपणे `type="button"` सेट करते), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- नोड वाचन आणि लेखन: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ट्री ऑपरेशन्स: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- इव्हेंट आणि क्लीनअप: `$on(el, evt, fn, opt)` (`tap -> click` मॅपिंग आणि पॅसिव्ह स्क्रोल लिसनिंगला समर्थन देते), `$hub(target, evt, fn)` (`WeakMap + Set` वर आधारित, प्रत्येक लक्ष्य इव्हेंटसाठी एकच नेटिव्ह लिसनर शेअर करते आणि शून्यावर आल्यावर स्वयंचलितपणे अनबाइंड करते), `$esc(fn)`, `un = $un(un_li, onDone)`
