# markdown regex-သုံးစွဲမှု သုည state machine Markdown parser

JS သန့်သန့် state machine ဖြင့် implement ပါသော CommonMark / GFM / Frontmatter / Math Markdown ဖတ်ရှုမှုနှင့် HTML ဖွဲ့စည်းကိရိယာဖြစ်ပြီး၊ အဓိက ဖတ်ရှုမှု code တွင် regular expression တစ်ခုမျှ မပါဝင်ဘဲ isomorphic HTML security filter ကို အတွင်းသွင်းကာ လိုအပ်သည့်အခါ `ui/math` ကို dynamic import လုပ်ငွေမ္တော်ဖြင့် formula များကို render ပေးသည်။

## အသုံးပြုနည်း

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// async render: math formula များကို တွေ့ရှိသည့်အခါမှသာ ui/math နှင့် WOFF2 font များကို dynamic load လုပ်သည်
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// sync parse နှင့် render
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## အင်္ဂါရပ်များ

- regex မသုံးဘဲ character state machine သက်သက်ဖြင့်၊ browser, Node နှင့် Bun တို့နှင့် ကိုက်ညီသည်
- Frontmatter ကို ထောက်ပံ့ပေးသည် (`tag`၊ `date`၊ `author`၊ `publish` တို့ကိုသာ ဖတ်ရှုမည်ဖြစ်ပြီး အားလုံးကို ချန်လှပ်နိုင်သည်။ `tag: #a #b` သို့မဟုတ် စာရင်းပုံစံဖြင့် ရေးသားနိုင်သည်။ `publish: false` ဖြစ်သော စာမျက်နှာများကို တည်ဆောက်ရာတွင် တိုက်ရိုက်ဖြတ်တောက်မည်ဖြစ်ပြီး ခေါင်းစဉ်အနေဖြင့် ပထမဆုံး H1 ကိုသာ ယူမည်)၊ GFM ဇယားများ၊ တာဝန်ချက်မှတ်ချက်ဘောက်စ်များ၊ GitHub Alert ကိုးကားချက်ဘလောက်များနှင့် ခေါင်းစဉ်အန်ကာ TOC တို့ကိုလည်း ထောက်ပံ့ပေးသည်။
- isomorphic state machine XSS filter ကို အတွင်းသွင်းထားသည် ( `javascript:`, `vbscript:`, image မဟုတ်သော `data:` နှင့် အန္တရာယ်ရှိသော tag/event များကို ဟန့်တားသည် )
- price `$100` နှင့် inline formula `$E=mc^2$` / `$$...$$` တို့ကို အလိုအလျောက် ခွဲခြားပြီး လိုအပ်သည့်အခါ `../math/_.js` ကို dynamic import လုပ်သည်
