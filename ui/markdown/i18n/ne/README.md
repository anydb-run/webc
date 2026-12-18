# markdown शून्य-रेगुलर अवस्था-यन्त्र Markdown पार्सर

शुद्ध JS अवस्था-यन्त्रद्वारा कार्यान्वित CommonMark / GFM / Frontmatter / Math Markdown पार्सिङ र HTML कम्पाइलर; मूल पार्सिङ कोडमा शून्य रेगुलर एक्सप्रेसन छ, समावेशित समरूप HTML सुरक्षा फिल्टर र आवश्यकतानुसार सूत्र रेन्डर गर्न `ui/math` लाई गतिशील रूपमा आयात गरिन्छ।

## प्रयोग

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// असमकालिक रेन्डरिङ: गणितीय सूत्र पत्ता लागेपछि मात्र ui/math र WOFF2 फन्ट गतिशील रूपमा लोड गरिन्छ
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// समकालिक पार्सिङ र रेन्डरिङ
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## विशेषताहरू

- शून्य-रेगुलर शुद्ध अक्षर-आधारित अवस्था-यन्त्र, ब्राउजर, Node र Bun सँग सुसङ्गत
- Frontmatter समर्थन (केवल `tag`, `date`, `author`, `publish` पहिचानिन्छ, सबै छोड्न सकिन्छ; `tag: #a #b` वा सूची रूपमा लेख्न सकिन्छ, `publish: false` भएका पृष्ठहरू निर्माणका क्रममा सिधै बाहिरिन्छन्, शीर्षकका लागि पहिलो H1 मात्र लिइन्छ), GFM तालिका, कार्य चेकबक्स, GitHub Alert उद्धरण ब्लक, शीर्षक-एङ्करयुक्त TOC
- समावेशित समरूप अवस्था-यन्त्र XSS फिल्टर (`javascript:`, `vbscript:`, तस्बिरबाहेकका `data:` र खतरनाक ट्याग/इभेन्टहरू अवरोध गर्ने)
- मूल्य `$100` र इनलाइन सूत्र `$E=mc^2$` / `$$...$$` लाई स्वतः छुट्याउँछ, आवश्यकतानुसार `../math/_.js` लाई गतिशील रूपमा आयात गर्छ
