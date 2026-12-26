# markdown regex-သုံးစွဲမှု သုည state machine Markdown parser

JS သန့်သန့် state machine ဖြင့် implement ပါသော CommonMark / GFM / Frontmatter / Math Markdown ဖတ်ရှုမှုနှင့် HTML ဖွဲ့စည်းကိရိယာဖြစ်ပြီး၊ အဓိက ဖတ်ရှုမှု code တွင် regular expression တစ်ခုမျှ မပါဝင်ဘဲ isomorphic HTML security filter ကို အတွင်းသွင်းကာ လိုအပ်သည့်အခါ `ui/math` ကို dynamic import လုပ်ငွေမ္တော်ဖြင့် formula များကို render ပေးသည်။

## အသုံးပြုနည်း

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` နှင့် `toHtml(md_text, opt)` တို့သည် render ရွေးချယ်စရာများကို ပူးတွဲအသုံးပြုသည်။ `mdOptions()` ကို ခေါ်ဆိုတိုင်း သီးသန့် instance တစ်ခု ဖန်တီးပေးသည်။

- `setBreaks`၊ `setStripH1`၊ `setHeadingIds`၊ `setExtBlank` တို့သည် အသီးသီး line break၊ H1 ခေါင်းစဉ်ဖယ်ရှားခြင်း၊ ခေါင်းစဉ် ID ဖန်တီးခြင်း၊ ပြင်ပ link ကို window အသစ်တွင် ဖွင့်ခြင်းတို့ကို ထိန်းချုပ်သည်။
- `setPrefix(href_prefix, src_prefix = '')` သည် link prefix နှင့် resource prefix ကို တစ်ကြိမ်တည်း သတ်မှတ်ပေးသည်။ resource prefix ကို ချန်ထားလျှင် link prefix ကို ပြန်အသုံးပြုသည်။
- `setHrefResolve(resolve)` သည် ကိုယ်ပိုင် link resolve function ကို သတ်မှတ်ပေးပြီး signature သည် `resolve(raw, is_img)` ဖြစ်သည်။ `is_img` သည် image URL ကို ခွဲခြားပေးသည်။ ကလွဲ string ပြန်ပေးလျှင် ဦးစားပေးအသုံးပြုပြီး၊ တန်ဖိုးမရှိသောအရာ ပြန်ပေးလျှင် prefix join သို့ ကลับပေးသည်။
- `setMathRender(render)` သည် formula render function ကို ထည့်သွင်းပေးပြီး signature သည် `render(tex, display)` ဖြစ်သည်။ `display` မှန်လျှင် block-level formula ကို render လုပ်သည်။ မဖော်ပြလျှင် default MathML ကို ပြန်ပေးသည်။
- `setMathFont(url)` သည် async render သည့်အခါ load လုပ်မည့် font stylesheet ကို သတ်မှတ်ပေးသည်။ ကလွဲ string ဖြစ်လျှင် load ခြင်းကို ပိတ်သည်။
- `parse(md_text = '')` သည် block-level AST၊ `meta` နှင့် `has_math` တို့ကို ပြန်ပေးသည်။ `mdBrief(md_text = '')` သည် `[title, body, meta]` ကို ပြန်ပေးသည်။ `render(md_text = '', opt?)` နှင့် `toHtml(md_text = '', opt?)` တို့သည် `{ html, title, desc, toc_li, meta, has_math }` ကို ပြန်ပေးသည်။

## အင်္ဂါရပ်များ

- regex မသုံးဘဲ character state machine သက်သက်ဖြင့်၊ browser, Node နှင့် Bun တို့နှင့် ကိုက်ညီသည်
- Frontmatter ကို ပံ့ပိုးပေးသည်（`tag`၊ `date`၊ `author`၊ `publish` တို့ကိုသာ သိရှိပြီး အားလုံး မရှိလည်းရသည်၊ `tag` က `#a #b` သို့မဟုတ် စာရင်း ပုံစံဖြင့် ရေးနိုင်သည်၊ `publish: false` ဟု သတ်မှတ်ထားသော စာမျက်နှာများကို development mode တွင် draft အဖြစ် ပြသပြီး publish build လုပ်ချိန်တွင် ကျော်လွန်သွားသည်၊ ခေါင်းစဉ်တွင် ပထမဆုံး H1 တစ်ခုတည်းကိုသာ ယူသည်）、GFM ဇယားများ、တာဝန် checkbox များ、GitHub Alert ဟိုက်ပိုက်、ခေါင်းစဉ် anchor TOC
- isomorphic state machine XSS filter ကို အတွင်းသွင်းထားသည် ( `javascript:`, `vbscript:`, image မဟုတ်သော `data:` နှင့် အန္တရာယ်ရှိသော tag/event များကို ဟန့်တားသည် )
- price `$100` နှင့် inline formula `$E=mc^2$` / `$$...$$` တို့ကို အလိုအလျောက် ခွဲခြားပြီး လိုအပ်သည့်အခါ `../math/_.js` ကို dynamic import လုပ်သည်
