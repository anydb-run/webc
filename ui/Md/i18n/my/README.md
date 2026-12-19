# လွယ်ကူပြီး လုံခြုံသော Markdown ဖော်ပြမှုကွန်ပွန်နင့်

Markdown စာသားကို အဆက်မပြတ်သော canvas စာမျက်နှာဖွဲ့စည်းမှု node အဖြစ် ဖော်ပြပြီး အန္တရာယ်ရှိသော link protocol များကို စစ်ဆေးကာ `Code` code block များနှင့် ကူးယူခလုတ်ကို ပေါင်းစပ်ထည့်သွင်းထားသည်။

## ချိတ်ဆက်အသုံးပြုရန် အဓိကအချက်များ

container နှင့် Markdown စာသားကို သွင်းပေးရုံဖြင့် အဓိကအကြောင်းအရာကို ပြသနိုင်ပြီး၊ code block များနှင့် ကူးယူခလုတ်များကို component မှ တပ်ဆင်ပေးသည်။ ခေါ်ဆိုသည့်ဘက်က static HTML ကို ဖန်တီးပြီးသားဖြစ်ပါက `mdHydrate(root)` ကို အသုံးပြု၍ code block များကို လွှဲယူပြီး အဓိကအကြောင်းအရာကို ထပ်တလဲလဲ render မလုပ်ပါနှင့်။

## အသုံးပြုမှုဥပမာ

```js
const [setMd, unmount] = Md(host, '# ခေါင်းစဉ်\n\nအကြောင်းအရာ')
```

code စာသားကို ချက်ချင်းပြသပေးမည်။ code block ကို တွေ့သည့်အခါမှ `Code` နှင့် `Copy` ကို load လုပ်ပြီး၊ စောင့်ဆိုင်းနေစဉ်အတွင်း ညာဘက်အပေါ်ထောင့်တွင် အရွယ်အစားသေးငယ်သော `Load` ကို ပြသမည်။ load လုပ်ရာမှာ အောင်မြင်မှုမရှိပါက စာသားကို လက်ဖြင့်ရွေးချယ်နိုင်သည်။ [markdown](https://webc.site/zh/ui/markdown) ၏ `mdOptions()` မှတစ်ဆင့် render ရွေးချယ်စရာများကို ဖန်တီးကာ လေးမြောက် parameter အဖြစ် ပို့ဆောင်နိုင်သည်။ `setMd(next_md, next_opt)` ကို ခေါ်ဆို၍ အကြောင်းအရာကို အပ်ဒိတ်လုပ်ပြီး၊ unmount လုပ်သည့်အခါ `unmount()` ကို ခေါ်ဆိုပါ။

## ပါရာမီတာများနှင့် ပြန်လည်ပေးသောတန်ဖိုးများ

- အလိုအလျောက် export လုပ်ထားသည့် `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` သည် document container ကို တပ်ဆင်ပြီး `[setMd, unmount]` ကို ပြန်ပေးသည်။ `setMd(next_md, next_opt)` သည် အဓိကအကြောင်းအရာနှင့် ရွေးချယ်စရာများကို အစားထိုးပေးသည်။
- `codeMount(host, code, lang)` ဖြင့် code block များကို ကိုယ်ပိုင်သတ်မှတ်နိုင်သည်။ `host` သည် code block ၏ placeholder node ဖြစ်ပြီး၊ `code` သည် code စာသား၊ `lang` သည် fence language identifier ဖြစ်သည်။ ပြန်ပေးထားသော value ၏ ဒုတိယအစိတ်အပိုင်းကို unmount function အဖြစ် အသုံးပြုနိုင်သည်။ မဖော်ပြပါက အတွင်းပိုင်းတွင် ပါဝင်နေသော `Code` နှင့် ကူးယူခလုတ်တို့ကို အသုံးပြုမည်။
- `opt` သည် [markdown](https://webc.site/zh/ui/markdown) ၏ render ရွေးချယ်စရာများကို လက်ခံနိုင်ပြီး၊ `breaks`၊ `strip_h1`၊ `heading_ids`၊ `ext_blank`၊ `href_prefix`၊ `src_prefix`၊ `hrefResolve`၊ `mathRender` နှင့် `font_url` တို့ ပါဝင်သည်။
- ရွေးချယ်နိုင်သော callback `onTitle(title)` သည် ပထမဆုံး render လုပ်သည့်အခါနှင့် အဓိကအကြောင်းအရာကို အစားထိုးသည်တိုင်း ပထမတန်းရှိ level 1 heading ကို တစ်ပြိုင်နက် ရရှိမည်။ heading မရှိပါက string ဟာကို ရရှိမည်။ ယင်းကို popup title ကို အပ်ဒိတ်လုပ်ရန် တိုက်ရိုက်အသုံးပြုနိုင်သည်။
- heading နှင့် metadata ကိုသာ ဖတ်ရှုလိုပါက `@webc.site/ui/markdown.js` မှ `mdBrief` ကို import လုပ်နိုင်ပြီး၊ component style များကို load လုပ်ရန် မလိုအပ်တော့ပေ။
- နာမည်ပေး export လုပ်ထားသော `mdSplit(md_text = '')` သည် ပထမဆုံး `# ` heading ကို အကျဉ်းချုပ်အဖြစ် ဆွဲထုတ်ပြီး `[brief, body, meta]` ကို ပြန်ပေးသည်။
- နာမည်ပေး export လုပ်ထားသော `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` သည် အကြောင်းအရာကို သတ်မှတ်ထားသော node တွင် တိုက်ရိုက် render လုပ်ပြီး cleanup function ကို ပြန်ပေးသည်။
- အမည်ပေး၍ export လုပ်ထားသော `mdHydrate(root)`：စတဲတစ်ရှင်းရှင်းဖြင့် render လုပ်ထားသည့် `pre.MdCode` code block များအတွက် container ကို အလိုအလျောက်ပတ်ပေးပြီး `Copy` ကူးယူခြင်းဘတ်နွန်းကို တပ်ဆင်ပေးသည်၊ ထို့နောက် unmount လုပ်နိုင်သော function ကို ပြန်ပေးသည်
