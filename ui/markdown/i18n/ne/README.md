# markdown शून्य-रेगुलर अवस्था-यन्त्र Markdown पार्सर

शुद्ध JS अवस्था-यन्त्रद्वारा कार्यान्वित CommonMark / GFM / Frontmatter / Math Markdown पार्सिङ र HTML कम्पाइलर; मूल पार्सिङ कोडमा शून्य रेगुलर एक्सप्रेसन छ, समावेशित समरूप HTML सुरक्षा फिल्टर र आवश्यकतानुसार सूत्र रेन्डर गर्न `ui/math` लाई गतिशील रूपमा आयात गरिन्छ।

## प्रयोग

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` र `toHtml(md_text, opt)` ले समान रेन्डरिङ विकल्प साझा गर्छन्। प्रत्येक `mdOptions()` कलले स्वतन्त्र इन्स्टेन्स बनाउँछ।

- `setBreaks`, `setStripH1`, `setHeadingIds` र `setExtBlank` ले क्रमशः लाइन ब्रेक, पहिलो स्तरको शीर्षक हटाउने, शीर्षक आईडी बनाउने र बाह्य लिङ्क नयाँ विन्डोमा खोल्ने कार्य नियन्त्रण गर्छन्।
- `setPrefix(href_prefix, src_prefix = '')` ले एकैपटक लिङ्क र स्रोतको प्रिफिक्स सेट गर्छ; स्रोतको प्रिफिक्स खाली भए लिङ्कको प्रिफिक्स नै पुनःप्रयोग गरिन्छ।
- `setHrefResolve(resolve)` ले कस्टम लिङ्क रिजोल्युसन फङ्सन सेट गर्छ, सिग्नेचर `resolve(raw, is_img)` छ र `is_img` ले छवि ठेगाना छुट्याउँछ। खाली नभएको स्ट्रिङ फर्किएमा त्यसलाई प्राथमिकता दिइन्छ; खाली मान फर्किएमा प्रिफिक्स जोडेर प्रयोग गरिन्छ।
- `setMathRender(render)` ले सूत्र रेन्डरिङ फङ्सन इनजेक्ट गर्छ, सिग्नेचर `render(tex, display)` छ; `display` सत्य भए ब्लक-स्तरको सूत्र रेन्डर हुन्छ। छोड्दा डिफल्ट MathML फर्किन्छ।
- `setMathFont(url)` ले असिङ्क्रोनस रेन्डरिङमा लोड हुने फन्ट स्टाइलशीट निर्दिष्ट गर्छ; खाली स्ट्रिङले लोड बन्द गर्छ।
- `parse(md_text = '')` ले ब्लक-स्तरको AST, `meta` र `has_math` फर्काउँछ। `mdBrief(md_text = '')` ले `[title, body, meta]` फर्काउँछ। `render(md_text = '', opt?)` र `toHtml(md_text = '', opt?)` ले `{ html, title, desc, toc_li, meta, has_math }` फर्काउँछन्।

## विशेषताहरू

- शून्य-रेगुलर शुद्ध अक्षर-आधारित अवस्था-यन्त्र, ब्राउजर, Node र Bun सँग सुसङ्गत
- Frontmatter (तर्फ `tag`, `date`, `author`, `publish` मात्र चिनिन्छ, सबै वैकल्पिक हुन सक्छन्; `tag` ले `#a #b` वा सूची लेखन समर्थन गर्छ; `publish: false` को रूपमा चिन्ह लगाइएका पृष्ठहरू डेभलपमेन्ट मोडमा ड्राफ्टको रूपमा पूर्वावलोकन गरिन्छ र प्रकाशन बिल्डमा छोडिन्छ; शीर्षकमा पहिलो H1 मात्र लिइन्छ), GFM तालिका, कार्य चेकबक्स, GitHub Alert उद्धरण ब्लक, शीर्षक एञ्कर TOC समर्थन गर्छ
- समावेशित समरूप अवस्था-यन्त्र XSS फिल्टर (`javascript:`, `vbscript:`, तस्बिरबाहेकका `data:` र खतरनाक ट्याग/इभेन्टहरू अवरोध गर्ने)
- मूल्य `$100` र इनलाइन सूत्र `$E=mc^2$` / `$$...$$` लाई स्वतः छुट्याउँछ, आवश्यकतानुसार `../math/_.js` लाई गतिशील रूपमा आयात गर्छ
