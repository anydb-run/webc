# စာမျက်နှာအတွင်း ရီဖရက်ရှင်းမရှိဘဲ ချိတ်ဆက်မှု ဟန့်တားခြင်းနှင့် အပြင်ချိတ်ဆက်မှုများကို ဝင်းဒိုးအသစ်တွင် ဖွင့်ခြင်း

ဘရောက်ဆာဘက်အတွက် သုံးသည့် JS သက်သက် link အမျိုးအစားခွဲခြားရေးနှင့် click ဟန့်တားရေး ကိရိယာ၊ တစ်ပင်လက်မှ HTML link များကို router က စီမံပေးပြီး၊ ပြင်ပ link များကို ပြတင်းပေါက်သစ်တွင် အလိုအလျောက် ဖွင့်ပေးသည် (Web ဘက်ခြမ်းတွင်သာ အသုံးပြုနိုင်သည်)။

## ပေါင်းစည်းသုံးစွဲခြင်း၏ အဓိကအချက်များ

container အတွင်း dynamic link များစွာရှိပါက `linkBind(root, onNav)` ကို တစ်ကြိမ်တည်းသာ bind ပါ။ `onNav` သည် ပစ်မှတ် URL၊ တစ်စာမျက်နှာတည်းဖြစ်/မဖြစ်၊ anchor နှင့် မူလ link ကို လက်ခံသည်။ [Router](https://webc.site/zh/ui/router) က စီမံပြီးဖြစ်သော စာမျက်နှာများတွင် ထပ်မံ bind မလုပ်ရပါ။ container ကို unmount လုပ်သည့်အခါ ပြန်ပေးထားသော unbind function ကို အသုံးပြုပါ။

## အသုံးပြုပုံနမူနာ

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## ပြင်ပထုတ်ပေးသည့် အင်တာဖေ့စ်များ

- `selfLink(a, e, skip_li?, local?)`：တစ်ပင်လက်မှ HTML link များကို default navigation တားဆီးပြီး `[url, same_doc, hash]` ကို ပြန်ပေးသည် (ပြင်ပ link များအတွက် `target="_blank"` နှင့် `rel="noopener noreferrer"` တို့ကို အလိုအလျောက် ဖြည့်စွက်ပြီး `null` ကို ပြန်ပေးသည်)
- `linkBind(root, onNav, skip_li?, local?)`：container ပေါ်တွင် `click` event ကို proxy လုပ်ပေးပြီး၊ callback signature သည် `(url, same_doc, hash, link)` ဖြစ်ကာ၊ unmount function ကို ပြန်ပေးသည်
- `DEFAULT_SKIP_LI`：သဘာဝအလျောက် လျစ်လျူရှုမည့် စတေ့တစ်အရင်းအမြစ်များ၏ အရင်းအနှီးစာရင်း (`/static/`၊ `/ls/`၊ `/font/` စသည်)
- `local` ၏ default တန်ဖိုးမှာ `false` ဖြစ်သည်။ local file ကို preview လုပ်သည့်အခါ `true` ကို pass ပေးခြင်းဖြင့် တစ်ပင်လက်မှ protocol အောက်ရှိ root path နှင့် anchor link များကို ဟန့်တားနိုင်သည်။
