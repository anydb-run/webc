# वर्ष-आधारित तिथि कार्ड टाइमलाइन नेविगेशन

ब्लॉग पोस्ट सूची और संस्करण लॉग के लिए वर्ष-आधारित तिथि कार्ड सूची, डेस्कटॉप पर स्टिकी साइडबार, संकीर्ण स्क्रीन (`<= 860px`) पर पृष्ठ-चौड़ाई वाली सामान्य सूची में डिग्रेड होती है, CSR रेंडरिंग और SSG स्टैटिक हाइड्रेशन का समर्थन करती है।

## उपयोग का उदाहरण

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ब्लॉग',
  [['2026', [['इंजन रिलीज़', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// प्रोग्रेसिव हाइड्रेशन के साथ स्टैटिक DOM (माउंट टैग ड्रॉपडाउन फ़िल्टरिंग)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## पैरामीटर और एक्सपोर्ट

- डिफ़ॉल्ट रूप से `Timeline(dom, title, group_li, onPick, extraRender)` एक्सपोर्ट करता है: `{ setGroups, setActive, setTitle, unmount }` लौटाता है
- नामित एक्सपोर्ट `timelineHydrate(root)`: SSR से सीधे रेंडर किए गए `.TagFilter` ड्रॉपडाउन को `ui/TagFilter` में हाइड्रेट करता है, कार्ड के `data-tag` के आधार पर मेल न खाने वाले कार्ड और खाली वर्षों को छिपाता है, और अनमाउंट फ़ंक्शन लौटाता है
