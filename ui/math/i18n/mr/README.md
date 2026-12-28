# math हलक्या LaTeX ते मूळ MathML रूपांतरण आणि आवश्यकतेनुसार फॉन्ट लोडिंग

शुद्ध JS वापरून LaTeX सूत्रांचे मूळ MathML मध्ये compile करा. [Markdown](../../../markdown/i18n/zh/README.md) शी [scan](../../../scan/i18n/zh/README.md) चे वर्ण-स्कॅनिंग, कंस जोडीकरण आणि escape लॉजिक सामायिक आहे; तृतीय-पक्ष parser अवलंबित्व नाही.

## एकत्रीकरणाचे मुद्दे

किमान कॉल `mathml(tex)` इनलाइन सूत्राची HTML स्ट्रिंग परत करते. स्वतंत्र ओळ हवी असल्यास दुसरा पॅरामीटर म्हणून `true` पास करा. ब्राउझर-साइडवर फॉन्ट लोड करण्यासाठी `mathFontEnsure(url)` वापरता येते; स्थित पृष्ठांसाठी header कंटेंट तयार करण्यासाठी `mathHeadHtml(url)` वापरा.

## वापर

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// स्थित साइट जनरेशन (SSG) मध्ये सूत्र असलेल्या पृष्ठांवरच site.nt math.font कॉन्फिगनुसार header टॅग inject केले जातात
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## वैशिष्ट्ये

- टॉप-लेव्हल एक्सप्रेशन्स एकेक करून parse करून output द्या; `<annotation encoding="application/x-tex">` मध्ये सूत्रांचा मूळ सॉर्स कोड जतन करा
- अधो-अपवर्ग, भिन्न, मूले, मॅट्रिक्स, `cases`, `align`, ग्रीक वर्ण व कलनशास्त्र ऑपरेटर यांचे समर्थन
- मॉड्यूल import करताना `18s@0.2.26/m.css` स्वयंचलितपणे dynamic load केले जाते; साइट `site.nt` मधील `math.font` वापरून ते override करू शकते; सूत्र नसलेल्या पृष्ठांवर फॉन्ट किंवा स्क्रिप्टचा zero overhead नसतो

## पॅरामीटर्स आणि एक्सपोर्ट्स

- डिफॉल्ट एक्सपोर्ट `mathml(tex, block = false)`: `tex` हा LaTeX सॉर्स कोड आहे, `block` खरे असल्यास `display="block"` add केले जाते, मूळ MathML स्ट्रिंग परत होते.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: दस्तऐवजात फॉन्ट स्टाइलशीट आणि मूलभूत टाइपसेटिंग नियम inject करते; `doc` उपलब्ध नसल्यास `false` परत करते. पहिल्या inject वर `true` परत करते; आधीपासून अस्तित्वात असल्यास किंवा समान कंटेंटची स्टाइल आधीच असल्यास `false` परत करते. वेगळा `css_url` पास केल्यास आधीपासूनच्या link चे पत्ता update केले जाते.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: स्थित पृष्ठांच्या header साठी वापरले जाणारे `<link data-webc-math>` आणि इनलाइन `<style data-webc-math>` स्ट्रिंग्स generate करते.
- `MATH_CSS`, `MATH_CSS_URL` आणि `MATH_FONT_FAMILY` ही constants export केली जातात; अनुक्रमे मूलभूत टाइपसेटिंग नियम, डिफॉल्ट फॉन्ट पत्ता आणि फॉन्ट-फॅमिली नाव `m` प्रदान करतात.
