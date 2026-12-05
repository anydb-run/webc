# बहुभाषिक स्विच बटण आणि व्हर्च्युअल स्क्रोल निवड पॉप-अप

`@i18n.site/lang` या भाषा-सूचीचे एकीकरण करून, `Box` आणि `Scroll` वापरून रिफ्रेशशिवाय भाषा स्विच करण्याचा अनुभव प्रदान करते.

## वापराचे उदाहरण

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## इंटरफेसचे विवरण

- डीफॉल्ट रूपात `I18n(dom, code_li, pop_dom, onPick)` एक्सपोर्ट केले जाते: भाषा-आयकॉन बटण माउंट करते आणि `unmount()` परत करते
- नामित एक्सपोर्ट `i18nOpen(pop_dom, code_li, onPick, onClose)`: थेट भाषा-निवड विंडो पॉप-अप करते
