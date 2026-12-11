# वर्षानुसार गटबंधित तारीख-कार्ड टाइमलाइन नेव्हिगेशन

ब्लॉग लेखांच्या सूची आणि आवृत्ती लॉगसाठी स्क्रोलवर चिकटून राहणारे वर्ष-आधारित टाइमलाइन नेव्हिगेशन; डेस्कटॉपवर ते बाह्य सावली नसलेल्या लिक्विड ग्लास कार्डांसह आणि `3px double` निवड-फ्रेमसह दिसते, तर मोबाइलवर (`<= 860px`) ते स्वयंचलितपणे आडव्या स्नॅप स्लाइडिंग रेलमध्ये संकुचित होऊन `Side` संपूर्ण आर्काइव्ह ड्रॉअरसह येते; CSR रेंडरिंग आणि SSG स्थिर हायड्रेशनला समर्थन देते.

## वापराचे उदाहरण

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ब्लॉग',
  [['2026', [['इंजिन प्रकाशन', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// प्रगतिशील हायड्रेशनसह स्थिर DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## पॅरामीटर आणि एक्सपोर्ट

- डीफॉल्ट एक्सपोर्ट `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` परत करते
- नामित एक्सपोर्ट `timelineHydrate(root, pop_dom, onPick)`：मोबाइलवरील हायलाइट केलेले कार्ड मध्यभागी आणते आणि ट्रिगर बटणावर आर्काइव्ह ड्रॉअर माउंट करते; अनमाउंट फंक्शन परत करते
