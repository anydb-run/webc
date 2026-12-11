# स्टिकी म्याट साइडबार नेभिगेसन मेनु

निर्बाध तरल ग्लास सिलिङ-साइड नेभिगेसन प्यानल (बाहिरी छायाँविहीन), `var(--nav-top, 68px)` मार्फत माथिल्लो नेभिगेसन बारसँगै सुचारु रूपमा लुकाइने/देखाइने, स्थान निर्धारण र दृश्य क्षेत्रको उचाइ सीमित गरिने; यसमा शीर्षक विभाजक रेखा, बहुस्तरीय इन्डेन्टेसन (`L3`) र वर्तमान अवस्थाको बायाँपट्टि नीलो सङ्केतक पट्टी अन्तर्निहित छ, साथै CSR डाइनामिक रेन्डरिङ र SSG प्रोग्रेसिभ हाइड्रेसनलाई समर्थन गर्छ।

## प्रयोगको उदाहरण

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'दस्तावेज',
  [
    ['छिटो सुरु', '#start', true],
    ['सामग्री संरचना', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// प्रोग्रेसिभ हाइड्रेसन, स्थिर रेन्डरिङ गरिएको DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## प्यारामिटर र एक्सपोर्ट

- डिफल्ट एक्सपोर्ट `Menu(dom, title, item_li, onPick)`: आइटम `[label, href, active, level]` हो, र यसले `{ setItems, setActive, setTitle, unmount }` फिर्ता गर्छ
- नामित एक्सपोर्ट `menuHydrate(root, onPick)`: पूर्व-रेन्डर गरिएको `.Menu` नोडलाई सिधै सम्हाल्छ र `[setActive, unmount]` फिर्ता गर्छ
