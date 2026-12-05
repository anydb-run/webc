# बहुभाषी स्विच बटन और वर्चुअल स्क्रॉल चयन पॉप-अप

`@i18n.site/lang` की भाषा सूची को एकीकृत करें, `Box` और `Scroll` के साथ मिलकर बिना रिफ्रेश किए भाषा स्विच करने का अनुभव प्रदान करें।

## उपयोग का उदाहरण

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## इंटरफ़ेस विवरण

- डिफ़ॉल्ट रूप से `I18n(dom, code_li, pop_dom, onPick)` एक्सपोर्ट करता है: भाषा आइकन बटन को माउंट करता है और `unmount()` लौटाता है
- नामित रूप से `i18nOpen(pop_dom, code_li, onPick, onClose)` एक्सपोर्ट करता है: सीधे भाषा चयन विंडो पॉप-अप करता है
