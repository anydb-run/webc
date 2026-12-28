# markdown ଶୂନ୍ୟ-ରେଗୁଲାର୍-ଏକ୍ସପ୍ରେସନ୍ ଷ୍ଟେଟ୍ ମେସିନ୍ Markdown ପାର୍ସର୍

ଶୁଦ୍ଧ JS ଷ୍ଟେଟ୍ ମେସିନ୍‌ରେ କାର୍ଯ୍ୟାନ୍ୱିତ CommonMark / GFM / Frontmatter / Math Markdown ପାର୍ସିଂ ଏବଂ HTML କମ୍ପାଇଲର୍, ମୂଳ ପାର୍ସିଂ କୋଡ୍‌ରେ ଶୂନ୍ୟଟି ରେଗୁଲାର୍ ଏକ୍ସପ୍ରେସନ୍, ଅନ୍ତର୍ନିହିତ ସମାକାର HTML ସୁରକ୍ଷା ଫିଲ୍ଟର୍ ଏବଂ ସୂତ୍ର ରେଣ୍ଡର୍ କରିବା ପାଇଁ ଆବଶ୍ୟକତା ଅନୁସାରେ `ui/math`କୁ ଡାଇନାମିକ୍ ଭାବେ ଇମ୍ପୋର୍ଟ କରାଯାଏ।

## ବ୍ୟବହାର

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ଓ `toHtml(md_text, opt)` ରେଣ୍ଡରିଂ ବିକଳ୍ପ ସାଂଗ୍ରହରେ ବ୍ୟବହାର କରନ୍ତି। ପ୍ରତ୍ୟେକ `mdOptions()` କଲ୍‌ରେ ଏକ ସ୍ୱାଧୀନ ଇନ୍‌ଷ୍ଟାନ୍ସ ସୃଷ୍ଟି ହୁଏ।

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` ଯଥାକ୍ରମେ ଲାଇନ୍ ବ୍ରେକ୍, ପ୍ରଥମ ସ୍ତର ଶୀର୍ଷକ ହଟାଇବା, ଶୀର୍ଷକ ID ସୃଷ୍ଟି ଏବଂ ବାହ୍ୟ ଲିଙ୍କକୁ ନୂଆ ୱିଣ୍ଡୋରେ ଖୋଲିବା ନିୟନ୍ତ୍ରଣ କରେ।
- `setPrefix(href_prefix, src_prefix = '')` ଲିଙ୍କ ଓ ସମ୍ବଳ ପ୍ରିଫିକ୍ସକୁ ଏକାଥରେ ସେଟ୍ କରେ; ସମ୍ବଳ ପ୍ରିଫିକ୍ସ ଖାଲି ଥିଲେ ଲିଙ୍କ ପ୍ରିଫିକ୍ସ ପୁନଃବ୍ୟବହାର ହୁଏ।
- `setHrefResolve(resolve)` କଷ୍ଟମ୍ ଲିଙ୍କ ପାର୍ସିଂ ଫଙ୍କସନ୍ ସେଟ୍ କରେ; ସିଗ୍ନେଚର୍ `resolve(raw, is_img)`, ଯେଉଁଠି `is_img` ଚିତ୍ର ଠିକଣା ଅଲଗା କରେ। ଅ-ଶୂନ୍ୟ ଷ୍ଟ୍ରିଙ୍ଗ୍ ଫେରାଇଲେ ତାହାକୁ ପ୍ରାଥମିକତା ଦିଆଯାଏ; ଶୂନ୍ୟ ମୂଲ୍ୟ ଫେରାଇଲେ ପ୍ରିଫିକ୍ସ ଯୋଗରେ ଫୋଲବ୍ୟାକ୍ ହୁଏ।
- `setMathRender(render)` ଫର୍ମୁଲା ରେଣ୍ଡରିଂ ଫଙ୍କସନ୍ ସନ୍ନିବେଶ କରେ; ସିଗ୍ନେଚର୍ `render(tex, display)`, `display` ସତ୍ୟ ଥିଲେ ବ୍ଲକ୍-ସ୍ତରୀୟ ଫର୍ମୁଲା ରେଣ୍ଡର୍ ହୁଏ। ବାଦ୍ ଦେଲେ ଡିଫଲ୍ଟ MathML ଫେରାଯାଏ।
- `setMathFont(url)` ଆସିଙ୍କ୍ରୋନସ୍ ରେଣ୍ଡରିଂରେ ଲୋଡ୍ ହେଉଥିବା ଫଣ୍ଟ ଷ୍ଟାଇଲ୍‌ସିଟ୍ ଠିକଣା ନିର୍ଦ୍ଦେଶ କରେ; ଖାଲି ଷ୍ଟ୍ରିଙ୍ଗ୍ ଲୋଡିଂ ବନ୍ଦ କରେ।
- `parse(md_text = '')` ବ୍ଲକ୍-ସ୍ତରୀୟ AST, `meta` ଓ `has_math` ଫେରାଏ। `mdBrief(md_text = '')` `[title, body, meta]` ଫେରାଏ। `render(md_text = '', opt?)` ଓ `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` ଫେରାଏ।

## ବୈଶିଷ୍ଟ୍ୟ

- ଶୂନ୍ୟ-ରେଗୁଲାର୍ ଶୁଦ୍ଧ କ୍ୟାରେକ୍ଟର୍ ଷ୍ଟେଟ୍ ମେସିନ୍, ବ୍ରାଉଜର୍, Node ଏବଂ Bun ସହ ସୁସଙ୍ଗତ
- Frontmatter ସମର୍ଥିତ (ମାତ୍ର `tag`, `date`, `author`, `publish` ଓହିଁ ଚିହ୍ନଟ ହୁଏ, ସମସ୍ତ ଦୋରହୀଣ; `tag` ପାଇଁ `#a #b` କିମ୍ବା ସୂଚୀ ଲେଖିକା ଗ୍ରହଣୀୟ; `publish: false` ଚିହ୍ନିତ ପୃଷ୍ଠା ବିକାଶ ମୋଡ୍‌ରେ ଡ୍ରାଫ୍ଟ ଭାବେ ଦୃଶ୍ୟମାନ, ପ୍ରକାଶନ ବ୍ରିଡ୍‌ରେ ଛାଡ଼ାଯାଏ; ଶୀର୍ଷକରେ ପ୍ରଥମ H1 ଓହିଁ ନିଆଯାଏ), GFM ଟେବୁଲ, ଟାସ୍କ ଚେକ୍‌ବକ୍ସ, GitHub Alert ଉସ୍ତାହନ ବ୍ଲକ୍, ଶୀର୍ଷକ ଆଙ୍କର TOC
- ଅନ୍ତର୍ନିହିତ ସମାକାର ଷ୍ଟେଟ୍ ମେସିନ୍ XSS ଫିଲ୍ଟର୍ (`javascript:`, `vbscript:`, ଚିତ୍ର ନୁହେଁ ଥିବା `data:`, ଏବଂ ବିପଜ୍ଜନକ ଟ୍ୟାଗ୍/ଇଭେଣ୍ଟ୍‌ଗୁଡ଼ିକୁ ଅଟକାଏ)
- ଦାମ `$100` ଏବଂ ଇନ୍‌ଲାଇନ୍ ସୂତ୍ର `$E=mc^2$` / `$$...$$` ମଧ୍ୟରେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ପାର୍ଥକ୍ୟ କରେ; ଆବଶ୍ୟକତା ଅନୁସାରେ `../math/_.js`କୁ ଡାଇନାମିକ୍ ଭାବେ ଇମ୍ପୋର୍ଟ କରେ
