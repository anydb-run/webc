# वर्षअनुसार समूहीकृत मिति-कार्ड टाइमलाइन नेभिगेसन

ब्लग लेख सूची र संस्करण लगका लागि वर्षअनुसार समूहीकृत मिति कार्ड सूची। डेस्कटपमा यो स्टिकी साइडबारको रूपमा देखिन्छ, साँघुरो स्क्रिनमा (`<= 860px`) पृष्ठ-चौडाइको सामान्य सूचीमा परिणत हुन्छ। CSR रेन्डरिङ र SSG स्ट्याटिक हाइड्रेसन समर्थन गर्छ।

## प्रयोग उदाहरण

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ब्लग',
  [['2026', [['इन्जिन रिलिज', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// क्रमिक हाइड्रेसनसहित स्ट्याटिक DOM (ट्याग ड्रपडाउन फिल्टर माउन्टिङ)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## प्यारामिटर र एक्सपोर्टहरू

- डिफल्ट एक्सपोर्ट `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` फर्काउँछ
- नामित एक्सपोर्ट `timelineHydrate(root)`: SSR बाट सिधै रेन्डर गरिएको `.TagFilter` ड्रपडाउनलाई `ui/TagFilter` मा हाइड्रेट गर्छ, कार्डको `data-tag` अनुसार मिल्ने नभएका कार्ड र खाली वर्ष लुकाउँछ, अनमाउन्ट फलन फर्काउँछ।
