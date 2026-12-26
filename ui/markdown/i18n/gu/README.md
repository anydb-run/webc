# markdown શૂન્ય-રેગ્યુલર સ્ટેટ મશીન Markdown પાર્સર

શુદ્ધ JS સ્ટેટ મશીનથી અમલમાં મૂકાયેલો CommonMark / GFM / Frontmatter / Math Markdown પાર્સર અને HTML કમ્પાઇલર; મુખ્ય પાર્સિંગ કોડમાં શૂન્ય રેગ્યુલર એક્સપ્રેશન છે, અંતર્નિહિત સમરૂપ HTML સુરક્ષા ફિલ્ટરિંગ કરે છે અને જરૂર પડતાં સૂત્રો રેન્ડર કરવા માટે `ui/math` ને ગતિશીલ રીતે આયાત કરે છે.

## ઉપયોગ

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` અને `toHtml(md_text, opt)` એક જ રેન્ડરિંગ વિકલ્પો વાપરે છે. દરેક વખતે `mdOptions()` બોલાવતાં એક અલગ ઇન્સ્ટન્સ બને છે.

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` અનુક્રમે લાઇન બ્રેક, પ્રથમ સ્તરના શીર્ષકોને દૂર કરવા, શીર્ષક ID બનાવવા અને બાહ્ય લિંક્સને નવી વિન્ડોમાં ખોલવાને નિયંત્રિત કરે છે.
- `setPrefix(href_prefix, src_prefix = '')` એકસાથે લિંક અને સંસાધનના પ્રીફિક્સ સેટ કરે છે; સંસાધનનો પ્રીફિક્સ ખાલી હોય તો લિંકનો પ્રીફિક્સ ફરીથી વાપરવામાં આવે છે.
- `setHrefResolve(resolve)` એક કસ્ટમ લિંક રિઝોલ્યુશન ફંક્શન સેટ કરે છે, જેનું સિગ્નેચર `resolve(raw, is_img)` છે અને `is_img` ઇમેજ સરનામાંને અલગ ઓળખે છે. જો ખાલી ન હોય તો પાછા મળેલું સ્ટ્રિંગ પ્રાથમિકતાથી વાપરવામાં આવે છે; ખાલી મૂલ્ય પાછા મળે તો પ્રીફિક્સ સાથે જોડાણના ડિફૉલ્ટ વિકલ્પનો ઉપયોગ થાય છે.
- `setMathRender(render)` સૂત્ર રેન્ડરિંગ ફંક્શન ઇન્જેક્ટ કરે છે, જેનું સિગ્નેચર `render(tex, display)` છે; `display` સાચું હોય તો બ્લોક-લેવલ સૂત્ર રેન્ડર થાય છે. બાકાત રાખવામાં આવે તો ડિફૉલ્ટ MathML પાછા મળે છે.
- `setMathFont(url)` એસિંક્રોનસ રેન્ડરિંગ દરમિયાન લોડ થતી ફોન્ટ સ્ટાઇલશીટ નિર્દિષ્ટ કરે છે; ખાલી સ્ટ્રિંગ લોડિંગ બંધ કરે છે.
- `parse(md_text = '')` બ્લોક-લેવલ AST, `meta` અને `has_math` પાછા મોકલે છે. `mdBrief(md_text = '')` એ `[title, body, meta]` પાછા મોકલે છે. `render(md_text = '', opt?)` અને `toHtml(md_text = '', opt?)` એ `{ html, title, desc, toc_li, meta, has_math }` પાછા મોકલે છે.

## વિશેષતાઓ

- શૂન્ય-રેગ્યુલર શુદ્ધ કેરેક્ટર સ્ટેટ મશીન, બ્રાઉઝર, Node અને Bun સાથે સુસંગત
- ફ્રન્ટમેટર (ફક્ત `tag`, `date`, `author`, `publish` ઓળખાય, બધા વૈકલ્પિક; `tag` માં `#a #b` અથવા લિસ્ટ લેખન સમર્પિત; `publish: false` તરીકે ચિહ્નિત પૃષ્ઠો ડેવલપમેન્ટ મોડમાં ડ્રાફ્ટ તરીકે પૂર્વદર્શન, પ્રસિદ્ધિ બિલ્ડમાં બાદ કરવામાં આવે; શીર્ષકમાં ફક્ત પ્રથમ H1), GFM કોષ્ટકો, કાર્ય ચેકબોક્સ, GitHub Alert ક્વોટ બ્લોક, શીર્ષક એન્કર TOC ની સમર્થન
- અંતર્નિહિત સમરૂપ સ્ટેટ મશીન XSS ફિલ્ટરિંગ (`javascript:`, `vbscript:`, ઇમેજ સિવાયના `data:` અને જોખમી ટૅગ્સ/ઇવેન્ટ્સને અવરોધે છે)
- કિંમત `$100` અને ઇન્લાઇન સૂત્ર `$E=mc^2$` / `$$...$$` વચ્ચે સ્વચાલિત રીતે ભેદ કરે છે અને જરૂર પડતાં `../math/_.js` ને ગતિશીલ રીતે આયાત કરે છે
