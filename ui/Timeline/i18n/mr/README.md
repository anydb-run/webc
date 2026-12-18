# वर्षानुसार गटबंधित तारीख-कार्ड टाइमलाइन नेव्हिगेशन

ब्लॉग लेखांच्या सूची आणि आवृत्ती लॉगसाठी वर्षानुसार गटबद्ध केलेली दिनांक कार्डांची सूची; डेस्कटॉपवर ही वर चिकटणारी साइडबार असते, तर अरुंद स्क्रीनवर (`<= 860px`) ती पृष्ठ-रुंदीची सामान्य सूची होते. CSR रेंडरिंग आणि SSG स्थिर हायड्रेशनला समर्थन देते.

## वापराचे उदाहरण

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ब्लॉग',
  [['2026', [['इंजिन प्रकाशन', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// प्रगतिशील हायड्रेशनसह स्थिर DOM (टॅग ड्रॉप-डाउन फिल्टर माउंटिंग)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## पॅरामीटर आणि एक्सपोर्ट

- डीफॉल्ट एक्सपोर्ट `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` परत करते
- नामित एक्सपोर्ट `timelineHydrate(root)`: SSR ने थेट रेंडर केलेल्या `.TagFilter` ड्रॉप-डाउनला `ui/TagFilter` मध्ये हायड्रेट करते; कार्डच्या `data-tag` नुसार जुळणी न होणारी कार्डे आणि रिक्त वर्षे लपवते, अनमाउंट फंक्शन परत करते
