# पारदर्शी फ्लोटिंग स्टिकी नेव्हिगेशन बार

पारदर्शी, फ्रेमहीन दुतर्फी स्लॉट नेव्हिगेशन बार; तो `Lg` लेआउट टोकन `--w-max` आणि `--pad-x` शेअर करून खालील मजकुरासोबत डावी-उजव्या बाजूंना संरेखित होतो. स्क्रॉल कंटेनरसह खाली स्क्रॉल केल्यावर स्वयंचलितपणे लपवणे आणि वर स्क्रॉल केल्यावर पुन्हा दिसणे यांना समर्थन देतो. तसेच `rx.hook(true)` वर आधारित `[onNav, navEmit]` एक्सपोर्ट करून संपूर्ण पृष्ठातील `--nav-top` यांसारख्या बाह्य स्थितींशी समन्वय साधतो.

## वापराचे उदाहरण

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## पॅरामीटर आणि एक्सपोर्ट

- डीफॉल्टने `Nav(dom, scroll_view, onState)` एक्सपोर्ट: डावे-उजवे स्लॉट आणि स्क्रॉल-आधारित दृश्यमानता-लपवणी लिसनर माउंट करते; `[left, right, unmount]` परत करते.
- नामित एक्सपोर्ट `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: विद्यमान नेव्हिगेशन नोड्स बाइंड करून दृश्यमानता-लपवणी स्थितीची सूचना शेअर करतात.
