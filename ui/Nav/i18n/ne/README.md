# पारदर्शी फ्लोटिङ सिलिङ नेभिगेसन बार

पारदर्शी, सीमारहित दुवैतर्फी स्लट नेभिगेसन बार, जसले तलको सामग्रीसँग दायाँ-बायाँ समानान्तर रूपमा संरेखित हुन `Lg` लेआउट टोकन `--w-max` र `--pad-x` साझा गर्छ; स्क्रोलिङ कन्टेनरसँगै तल स्क्रोल गर्दा स्वतः सङ्कुचित हुने र माथि स्क्रोल गर्दा फेरि देखा पर्ने सुविधा समर्थन गर्छ, साथै `rx.hook(true)` मा आधारित `[onNav, navEmit]` एक्सपोर्ट गरी पूरै पृष्ठलाई `--nav-top` जस्ता बाह्य अवस्थाहरूसँग समन्वय गर्न सक्षम बनाउँछ।

## प्रयोगको उदाहरण

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## प्यारामिटरहरू र एक्सपोर्टहरू

- डिफल्ट रूपमा `Nav(dom, scroll_view, onState)` एक्सपोर्ट गर्छ: दायाँ-बायाँ स्लटहरू माउन्ट गर्छ र स्क्रोलिङअनुसार देखाउने-लुकाउने अवस्थाको निगरानी गर्छ, तथा `[left, right, unmount]` फिर्ता गर्छ।
- नामित एक्सपोर्टहरू `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: पहिलेबाट मौज्दात नेभिगेसन नोडहरूलाई बाइन्ड गर्छन् र देखाउने-लुकाउने अवस्थासम्बन्धी सूचनाहरू साझा गर्छन्।
