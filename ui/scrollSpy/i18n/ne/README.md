# स्क्रोल एङ्कर हाइलाइट ट्र्याकिङ

हल्का र शुद्ध JS स्क्रोल लिसनर, जसले रियल-टाइममा भ्युपोर्ट वा स्क्रोल कन्टेनरभित्र हाल पढिएको शीर्षकको इन्डेक्स गणना गरेर साइडबारको विषयवस्तु स्वचालित रूपमा हाइलाइट गर्छ; साथै शीर्षक स्वचालित स्क्यानिङ टुल `spyScan` पनि उपलब्ध गराउँछ।

## प्रयोग उदाहरण

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## प्यारामिटर र एक्सपोर्ट

- डिफल्ट एक्सपोर्ट `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`scroll_view` को स्क्रोल इभेन्ट लिसन गर्छ, हिट भएको एलिमेन्टको इन्डेक्स परिवर्तन हुँदा `onActive(idx, el)` कलब्याक हुन्छ, र क्लिनअप फङ्सन `unmount()` फर्काउँछ
- नामित एक्सपोर्ट `spyScan(container, sel = 'h2[id], h3[id]')`：कन्टेनरभित्र `id` भएका शीर्षक एलिमेन्टहरू स्क्यान गर्छ, र `[[id, text, level, el], ...]` फर्काउँछ
