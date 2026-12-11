# अत्यन्त सरल नेटिभ Web DOM प्रिमिटिभ लाइब्रेरी

कुनै थर्ड-पार्टी निर्भरता नभएको ब्राउजर नेटिभ DOM सञ्चालन, इभेन्ट बाइन्डिङ र आइडेम्पोटेन्ट सफाइ उपकरणसमूह; हातैले लेखिएको बोइलरप्लेट कोडको विकल्प हो र हेडलेस DOM परीक्षणसँग पनि सुसङ्गत छ।

## प्रयोग उदाहरण

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ठीक छ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## एक्सपोर्ट गरिएका इन्टरफेसहरू

- नोड सिर्जना: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (स्वतः `type="button"` सेट गर्छ), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- नोड पढाइ-लेखाइ: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- ट्री सञ्चालन: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- इभेन्ट र सफाइ: `$on(el, evt, fn, opt)` (`tap -> click` म्यापिङ र प्यासिभ स्क्रोल लिसनर समर्थन गर्छ), `$hub(target, evt, fn)` (`WeakMap + Set` मा आधारित; प्रत्येक लक्ष्य-इभेन्टका लागि एउटै नेटिभ लिसनर साझा गर्छ र गणना शून्य हुँदा स्वतः अनबाइन्ड गर्छ), `$esc(fn)`, `un = $un(un_li, onDone)`
