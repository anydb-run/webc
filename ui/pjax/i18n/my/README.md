# Refresh မလုပ်ဘဲ SSG စာမျက်နှာ Soft Jump နှင့် Island Lifecycle

`ui/link` နှင့် Fetch + DOMParser အပေါ် အခြေခံထားသော Progressive Enhancement PJAX Engine (Web ဘက်တွင်သာ အသုံးပြုနိုင်သည်)။ အတူတူ Origin ရှိသော Target HTML ကို အလိုအလျောက် ဆွဲယူပြီး Header Style များနှင့် လိုအပ်သည့် Module Script များကို Sync လုပ်ကာ ယခင်စာမျက်နှာ Island ကို Unmount လုပ်ပြီး စာမျက်နှာသစ် Island ကို Mount လုပ်ပေးသည်။

## အသုံးပြုနည်း နမူနာ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Export Interface နှင့် Configuration Constant များ

- `pjaxInit(conf_li)`-သည် `[[PJAX_XXX, val], ...]` ပုံစံဖြင့် Configuration များ (`PJAX_MAIN`၊ `PJAX_SKIP`၊ `PJAX_SWAP`၊ `PJAX_DONE`၊ `PJAX_CACHE`) ကို ထည့်သွင်းပေးပြီး `[go, unmount]` ကို ပြန်ပေးသည်။
- `pjaxHook(key, mountFn)`-သည် Entry များစွာပါဝင်သော Bundle များကြားတွင် Page Island Mount Callback `mountFn(main, url, path, hash) => unmount` ကို Idempotent ဖြင့် Register လုပ်သည်။
- `pjaxGo(url)`-သည် Programmatically ဖြင့် စာမျက်နှာအတွင်း Refresh မလုပ်ဘဲ Jump လုပ်ခြင်းကို Trigger လုပ်သည်။
