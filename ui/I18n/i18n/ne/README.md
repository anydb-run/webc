# बहुभाषी स्विच बटन र भर्चुअल स्क्रोल चयन पप-अप

`@i18n.site/lang` को भाषा सूचीलाई एकीकृत गरी, `Box` र `Scroll` सँग मिलाएर पृष्ठ रिफ्रेस नगरी भाषा स्विच गर्ने अनुभव प्रदान गर्छ।

## प्रयोगको उदाहरण

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## इन्टरफेस विवरण

- डिफल्ट रूपमा `I18n(dom, code_li, pop_dom, onPick)` एक्सपोर्ट गरिन्छ: भाषा आइकन बटन माउन्ट गरी `unmount()` फर्काउँछ।
- नामित रूपमा `i18nOpen(pop_dom, code_li, onPick, onClose)` एक्सपोर्ट गरिन्छ: सिधै भाषा चयन विन्डो पप-अप गराउँछ।
