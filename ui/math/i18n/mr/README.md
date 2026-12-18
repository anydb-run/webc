# math हलक्या LaTeX ते मूळ MathML रूपांतरण आणि आवश्यकतेनुसार फॉन्ट लोडिंग

शून्य अवलंबित्वे असलेला, शुद्ध JS मध्ये कार्यान्वित LaTeX गणितीय सूत्र विश्लेषक आणि मूळ MathML संकलक; अंतर्निहित स्वयं-होस्ट केलेला Latin Modern Math WOFF2 फॉन्ट व आवश्यकतेनुसार इंजेक्शन साधन.

## वापर

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// क्लायंटकडे आवश्यकतेनुसार @font-face व टायपोग्राफी शैली इंजेक्ट करा
mathFontEnsure()

// स्थिर साइट जनरेशन (SSG) मध्ये केवळ सूत्रे असलेल्या पृष्ठांवर हेडर टॅग इंजेक्ट करा
const head_tags = mathHeadHtml('/font/math.woff2')
```

## वैशिष्ट्ये

- लेक्सिकल विश्लेषण व AST संकलनातून मूळ `<math>`, `semantics` व `<annotation encoding="application/x-tex">` निष्कासित होते
- अधो-अपवर्ग, भिन्न, मूले, मॅट्रिक्स, `cases`, `align`, ग्रीक वर्ण व कलनशास्त्र ऑपरेटर यांचे समर्थन
- स्वयं-होस्ट केलेला `font/math.woff2` (Latin Modern Math), `ui/markdown` सोबत आवश्यकतेनुसार गतिशीलपणे लोड होतो; सूत्रे नसलेल्या पृष्ठांवर फॉन्ट किंवा स्क्रिप्टचा शून्य ओव्हरहेड
