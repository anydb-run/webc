# लेख की विषय-सूची नेविगेशन

`Menu` और `scrollSpy` के संयोजन पर आधारित दाईं ओर तैरती हुई विषय-सूची कंपोनेंट, जो लेख कंटेनर से `id` वाले शीर्षकों का स्वचालित स्कैन, स्क्रॉल-संचालित हाइलाइटिंग, और SSG स्थैतिक विषय-सूची का सीधा हाइड्रेशन सपोर्ट करती है।

## उपयोग उदाहरण

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR स्वचालित स्कैन और रेंडरिंग
const [setSource, setTitle, unmount] = Toc(aside, 'विषय-सूची', spyScan(article_el))

// SSG स्थैतिक हाइड्रेशन
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## पैरामीटर और एक्सपोर्ट

- डिफ़ॉल्ट रूप से `Toc(dom, title, src, scroll_view = window, offset = 110)` एक्सपोर्ट किया जाता है：`src` एक स्थिर `[[id, label, level, el?], ...]` ऐरे होता है, जो `spyScan` के आउटपुट के समान है, और `[setSource, setTitle, unmount]` लौटाता है；यदि कंटेनर से स्कैन करने की आवश्यकता हो तो पहले `spyScan(container)` कॉल करें
- नामित एक्सपोर्ट `tocHydrate(root, scroll_view = window, offset = 110)`: स्थैतिक रूप से रेंडर किए गए `.Menu.Toc` नोड को संभालता है और स्क्रॉल हाइलाइटिंग को बाइंड करता है, तथा अनमाउंट फ़ंक्शन लौटाता है
