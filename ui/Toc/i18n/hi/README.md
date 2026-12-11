# लेख की विषय-सूची नेविगेशन

`Menu` और `scrollSpy` के संयोजन पर आधारित दाईं ओर तैरती हुई विषय-सूची कंपोनेंट, जो लेख कंटेनर से `id` वाले शीर्षकों का स्वचालित स्कैन, स्क्रॉल-संचालित हाइलाइटिंग, और SSG स्थैतिक विषय-सूची का सीधा हाइड्रेशन सपोर्ट करती है।

## उपयोग उदाहरण

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR स्वचालित स्कैन और रेंडरिंग
const [setSource, setTitle, unmount] = Toc(aside, 'विषय-सूची', article_el)

// SSG स्थैतिक हाइड्रेशन
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## पैरामीटर और एक्सपोर्ट

- डिफ़ॉल्ट एक्सपोर्ट `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` कंटेनर एलिमेंट या `[[label, id, level], ...]` का समर्थन करता है, और `[setSource, setTitle, unmount]` लौटाता है
- नामित एक्सपोर्ट `tocHydrate(root, scroll_view = window, offset = 110)`: स्थैतिक रूप से रेंडर किए गए `.Menu.Toc` नोड को संभालता है और स्क्रॉल हाइलाइटिंग को बाइंड करता है, तथा अनमाउंट फ़ंक्शन लौटाता है
