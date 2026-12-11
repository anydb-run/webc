# markdown શૂન્ય-રેગ્યુલર સ્ટેટ મશીન Markdown પાર્સર

શુદ્ધ JS સ્ટેટ મશીનથી અમલમાં મૂકાયેલો CommonMark / GFM / Frontmatter / Math Markdown પાર્સર અને HTML કમ્પાઇલર; મુખ્ય પાર્સિંગ કોડમાં શૂન્ય રેગ્યુલર એક્સપ્રેશન છે, અંતર્નિહિત સમરૂપ HTML સુરક્ષા ફિલ્ટરિંગ કરે છે અને જરૂર પડતાં સૂત્રો રેન્ડર કરવા માટે `ui/math` ને ગતિશીલ રીતે આયાત કરે છે.

## ઉપયોગ

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// અસમકાલિક રેન્ડરિંગ: ગણિતીય સૂત્રો શોધાતાં જ ui/math અને WOFF2 ફોન્ટ ગતિશીલ રીતે લોડ થાય છે
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// સમકાલિક પાર્સિંગ અને રેન્ડરિંગ
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## વિશેષતાઓ

- શૂન્ય-રેગ્યુલર શુદ્ધ કેરેક્ટર સ્ટેટ મશીન, બ્રાઉઝર, Node અને Bun સાથે સુસંગત
- Frontmatter, GFM ટેબલ, ટાસ્ક ચેકબોક્સ, GitHub Alert ક્વોટ બ્લોક, શીર્ષક એંકર અને TOC ને સપોર્ટ કરે છે
- અંતર્નિહિત સમરૂપ સ્ટેટ મશીન XSS ફિલ્ટરિંગ (`javascript:`, `vbscript:`, ઇમેજ સિવાયના `data:` અને જોખમી ટૅગ્સ/ઇવેન્ટ્સને અવરોધે છે)
- કિંમત `$100` અને ઇન્લાઇન સૂત્ર `$E=mc^2$` / `$$...$$` વચ્ચે સ્વચાલિત રીતે ભેદ કરે છે અને જરૂર પડતાં `../math/_.js` ને ગતિશીલ રીતે આયાત કરે છે
