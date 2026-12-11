# वर्ष-आधारित तिथि कार्ड टाइमलाइन नेविगेशन

ब्लॉग पोस्ट सूची और वर्ज़न लॉग के लिए स्टिकी वर्ष टाइमलाइन नेविगेशन; डेस्कटॉप पर बिना बाहरी शैडो वाले लिक्विड ग्लास कार्ड और `3px double` सेलेक्शन बॉक्स के साथ प्रस्तुत, मोबाइल पर (`<= 860px`) स्वचालित रूप से क्षैतिज स्नैपिंग स्लाइडिंग रेल में सिमट जाता है और `Side` फुल-आर्काइव ड्रॉअर के साथ जोड़ा जाता है; CSR रेंडरिंग व SSG स्टैटिक हाइड्रेशन सपोर्ट करता है।

## उपयोग का उदाहरण

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ब्लॉग',
  [['2026', [['इंजन रिलीज़', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// प्रगतिशील हाइड्रेशन स्टैटिक DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## पैरामीटर और एक्सपोर्ट

- डिफ़ॉल्ट एक्सपोर्ट `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` लौटाता है
- नेम्ड एक्सपोर्ट `timelineHydrate(root, pop_dom, onPick)`：मोबाइल पर केंद्रित हाइलाइटेड कार्ड को संभालता है और ट्रिगर बटन के लिए आर्काइव ड्रॉअर माउंट करता है, अनमाउंट फ़ंक्शन लौटाता है
