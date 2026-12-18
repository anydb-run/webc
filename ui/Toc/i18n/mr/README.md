# लेखाची विषयसूची आउटलाइन नेव्हिगेशन

उजव्या बाजूला तरंगणारा आउटलाइन घटक, जो `Menu` आणि `scrollSpy` यांच्या संयोगावर आधारित आहे; लेखाच्या कंटेनरमधून `id` असलेल्या शीर्षकांचे स्वयंचलित स्कॅनिंग, स्क्रोलिंगशी जोडलेले हायलाइटिंग आणि SSG स्थिर विषयसूचीचे थेट हायड्रेशन यांचे समर्थन करतो.

## वापराचे उदाहरण

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR स्वयंचलित स्कॅनिंग रेंडरिंग
const [setSource, setTitle, unmount] = Toc(aside, 'विषयसूची', spyScan(article_el))

// SSG स्थिर हायड्रेशन
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## पॅरामीटर आणि एक्सपोर्ट

- डिफॉल्ट एक्सपोर्ट `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` हे `[[id, label, level, el?], ...]` अॅरे म्हणून स्थिर असते, जे `spyScan` च्या आउटपुटशी जुळते; ते `[setSource, setTitle, unmount]` परत करते; कंटेनरमधून स्कॅन करायचे असल्यास आधी `spyScan(container)` कॉल करा
- नामित एक्सपोर्ट `tocHydrate(root, scroll_view = window, offset = 110)`: स्थिर रेंडरिंगमधील `.Menu.Toc` नोड ताब्यात घेऊन स्क्रोलिंग हायलाइटिंगशी जोडतो; परतावा अनमाउंट फंक्शन
