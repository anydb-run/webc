# math हल्का LaTeX से नेटिव MathML में रूपांतरण और आवश्यकतानुसार फ़ॉन्ट लोडिंग

बिना निर्भरता, शुद्ध JS आधारित LaTeX गणितीय सूत्र विश्लेषक और नेटिव MathML कंपाइलर, जिसमें स्व-होस्टेड Latin Modern Math WOFF2 फ़ॉन्ट और आवश्यकतानुसार इंजेक्शन टूल अंतर्निहित हैं।

## उपयोग

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// क्लाइंट-साइड पर आवश्यकतानुसार @font-face और टाइपसेटिंग शैलियों का इंजेक्शन
mathFontEnsure()

// स्टैटिक साइट जनरेशन (SSG) में केवल सूत्रयुक्त पृष्ठों पर ही हेडर टैग इंजेक्ट किए जाते हैं
const head_tags = mathHeadHtml('/font/math.woff2')
```

## विशेषताएँ

- लेक्सिकल और AST संकलन से नेटिव `<math>`, `semantics` और `<annotation encoding="application/x-tex">` आउटपुट होता है
- सुपरस्क्रिप्ट/सबस्क्रिप्ट, भिन्न, मूल, मैट्रिक्स, `cases`, `align`, ग्रीक वर्ण और कैलकुलस ऑपरेटर का समर्थन
- स्व-होस्टेड `font/math.woff2` (Latin Modern Math), `ui/markdown` के साथ आवश्यकतानुसार डायनामिक रूप से लोड होता है; बिना सूत्र वाले पृष्ठों पर फ़ॉन्ट और स्क्रिप्ट का शून्य ओवरहेड
