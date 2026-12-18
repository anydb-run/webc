# math हल्का LaTeX लाई मूल MathML मा रूपान्तरण र आवश्यकताअनुसार फन्ट लोडिङ

शून्य निर्भरता, शुद्ध JS मा कार्यान्वित LaTeX गणितीय सूत्र विश्लेषक र मूल MathML कम्पाइलर; अन्तर्निहित आफैँ होस्ट गरिने Latin Modern Math WOFF2 फन्ट र आवश्यकताअनुसार इन्जेसन उपकरण।

## प्रयोग

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// क्लाइन्टमा आवश्यकताअनुसार @font-face र टाइपोग्राफी शैली इन्जेक्ट गर्नुहोस्
mathFontEnsure()

// स्थिर साइट जनरेसन (SSG) मा सूत्र भएका पृष्ठमा मात्र हेडर ट्याग इन्जेक्ट गर्नुहोस्
const head_tags = mathHeadHtml('/font/math.woff2')
```

## विशेषताहरू

- लेक्सिकल र AST कम्पाइलेसनले मूल `<math>`, `semantics` र `<annotation encoding="application/x-tex">` आउटपुट गर्छ
- सुपरस्क्रिप्ट-सबस्क्रिप्ट, भिन्न, मूल, म्याट्रिक्स, `cases`, `align`, ग्रीक अक्षर र कलन सञ्चालकहरूको समर्थन
- आफैँ होस्ट गरिने `font/math.woff2` (Latin Modern Math), `ui/markdown` सँग मिलेर आवश्यकताअनुसार गतिशील रूपमा लोड हुन्छ; सूत्र नभएका पृष्ठमा फन्ट र स्क्रिप्टको खर्च शून्य
