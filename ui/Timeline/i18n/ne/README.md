# वर्षअनुसार समूहीकृत मिति-कार्ड टाइमलाइन नेभिगेसन

ब्लग लेखहरूको सूची र संस्करण लगका लागि स्क्रिनमाथि आसिन रहने वर्ष-आधारित टाइमलाइन नेभिगेसन। डेस्कटपमा बाहिरी छायाँरहित लिक्विड-ग्लास कार्ड र `3px double` चयन-फ्रेममा प्रस्तुत गरिन्छ; मोबाइलमा (`<= 860px`) यसले स्वतः क्षैतिज रूपमा आसिन हुने स्लाइडिङ रेलमा संकुचित हुन्छ र `Side` पूर्ण-सङ्ग्रह ड्रअरसँग जोडिन्छ। यसले CSR रेन्डरिङ र SSG स्ट्याटिक हाइड्रेसन दुवैलाई समर्थन गर्छ।

## प्रयोग उदाहरण

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ब्लग',
  [['2026', [['इन्जिन रिलिज', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// क्रमशः हाइड्रेट गरिने स्ट्याटिक DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## प्यारामिटर र एक्सपोर्टहरू

- डिफल्ट एक्सपोर्ट `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` फिर्ता गर्छ
- नामित एक्सपोर्ट `timelineHydrate(root, pop_dom, onPick)`：मोबाइलमा केन्द्रित हाइलाइटेड कार्ड तयार गर्छ र ट्रिगर बटनमा सङ्ग्रह ड्रअर जोड्छ; अनमाउन्ट फलन फिर्ता गर्छ
