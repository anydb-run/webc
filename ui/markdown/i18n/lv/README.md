# Markdown — nulles regulāro izteikumu stāvokļu automāta Markdown parsētājs

CommonMark / GFM / Frontmatter / Math Markdown parsētājs un HTML kompilators, kas reālisēts ar tīru JS stāvokļu automātu; pamatā parsēšanas kodā nav regulāro izteikumu, iebūvēta izomorfiska HTML drošības filtrēšana un pēc vajadzības notiek dinamisks moduļa `ui/math` importēšana formulu renderēšanai.

## Lietošana

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` un `toHtml(md_text, opt)` izmanto vienus un tos pašus renderēšanas parametrus. Katra `mdOptions()` izsaukuma laikā tiek izveidots neatkarīgs instances.

- `setBreaks`, `setStripH1`, `setHeadingIds` un `setExtBlank` attiecīgi kontrolē rindu pārtraukumus, pirmā līmeņa virsrakstu noņemšanu, virsrakstu ID ģenerēšanu un ārējo saites atvēršanu jaunā logā.
- `setPrefix(href_prefix, src_prefix = '')` vienlaikus iestata saites un resursu prefiksus; ja resursu prefikss ir tukšs, tiek atkārtoti izmantots saites prefikss.
- `setHrefResolve(resolve)` iestata pielāgotu saites izšķiršanas funkciju ar parakstu `resolve(raw, is_img)`, kur `is_img` norāda, vai adrese ir attēla. Ja funkcija atgriež netukšu virkni, tā tiek izmantota prioritāri; ja atgriež tukšu vērtību, tiek izmantots prefiksu apvienošana.
- `setMathRender(render)` ievieto formulas renderēšanas funkciju ar parakstu `render(tex, display)`, kur `display` ir `true`, ja tiek renderēta bloka līmeņa formula. Ja funkcija netiek norādīta, tiek atgriezta noklusējuma MathML.
- `setMathFont(url)` norāda fontu stilu lapu, kas tiek ielādēta asinhronās renderēšanas laikā; tukša virkne atspējo ielādi.
- `parse(md_text = '')` atgriež bloka līmeņa AST, `meta` un `has_math`. `mdBrief(md_text = '')` atgriež `[title, body, meta]`. `render(md_text = '', opt?)` un `toHtml(md_text = '', opt?)` atgriež `{ html, title, desc, toc_li, meta, has_math }`.

## Iespējas

- Nulles regulāro izteikumu tīrs simbolu stāvokļu automāts, kas saderīgs ar pārlūkprogrammām, Node un Bun
- Atbalsta Frontmatter (tik atpazītas `tag`, `date`, `author` un `publish`; visas var izlaist; `tag` atbalsta `#a #b` vai saraksta formu; lapām, kurām ir norādīts `publish: false`, attīstības režīmā tiek priekšskatītas kā melnraksti, bet publicēšanas kompilējumā tiek izlaistas; virsrakstā tiek ņemta tikai pirmā H1), GFM tabulas, uzdevumu apsimerķēšanas rūtiņas, GitHub Alert citātu blokus, virsrakstu enkurus TOC
- Iebūvēts izomorfiska stāvokļu automāta XSS filtrs (bloķē `javascript:`, `vbscript:`, neattēlu `data:` un bīstamus tagus/notikumus)
- Automātiski atšķir cenu `$100` no rindas formulas `$E=mc^2$` / `$$...$$` un pēc vajadzības dinamiski importē `../math/_.js`
