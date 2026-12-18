# पारदर्शी फ़्लोटिंग स्टिकी नेविगेशन बार

पारदर्शी, बॉर्डररहित, दोनों ओर स्लॉट वाला नेविगेशन बार, जो `Lg` लेआउट टोकन `--w-max` और `--pad-x` साझा करता है और नीचे की सामग्री के साथ बाएँ-दाएँ संरेखित रहता है। यह स्क्रॉल कंटेनर में नीचे स्क्रॉल करने पर स्वतः छिपने और ऊपर स्क्रॉल करने पर तैरकर सामने आने की सुविधा देता है, साथ ही `rx.hook(true)` पर आधारित `[onNav, navEmit]` निर्यात करता है, ताकि पूरे पृष्ठ पर `--nav-top` जैसी बाहरी स्थितियों को समन्वित किया जा सके।

## उपयोग का उदाहरण

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## पैरामीटर और एक्सपोर्ट

- डिफ़ॉल्ट एक्सपोर्ट `Nav(dom, scroll_view, onState)`: बाएँ और दाएँ स्लॉट माउंट करता है तथा स्क्रॉल पर दिखने-छिपने की निगरानी जोड़ता है, और `[left, right, unmount]` लौटाता है
- नामित एक्सपोर्ट `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: मौजूदा नेविगेशन नोड बाइंड करते हैं और दिखने-छिपने की स्थिति की सूचनाएँ साझा करते हैं
