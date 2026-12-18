# အဆင့်ဆင့် ဘိုင်နာရီ ရွေးချယ်မှု အတည်ပြုကုဒ်

`@i18n.site/icode` ဘိုင်နယ်ကုဒ်ပြုစုမှုပိဿာအပေါ် အခြေခံသော နှိပ်ရွေး CAPTCHA component။ `POST /captcha` စိန်ခေါ်မှုဆွဲယူခြင်း၊ မအောင်မြင်ပါက မူလနေရာပြန်သက်သာခြင်း၊ ဘာသာစကားများ အချိန်နှင့်တစ်ပြေးညီ ပြောင်းလဲခြင်းနှင့် FIFO အစဉ်လိုက် popup စဉ်တန်းတို့ကို အတွင်းသွင်းထားသည်။ `hix` framework server-side CAPTCHA middleware နှင့် `reqCap` တက်ကြွစစ်ဆေးမှုနှင့် ကိုက်ညီသည်။

- တပ်ဆင်ခြင်း: `Captcha(dom, onSubmit, opt_li?)` သည် uninstall function ကို ပြန်ပေးသည်။ `POST` request ဖြင့် `CAP_PATH` (default `/captcha`) မှ `Challenge` frame ကို ရယူသည်။ နှိပ်ဆက်ပြီးသောအခါ `(Seed, Vec<(u16, u16)>)` ကို encode ပြီး `onSubmit(frame, signal)` ကို ခေါ်ဆိုသည်။ `Uint8Array` ပြန်ပေးပါက မူလနေရာတွင် စိန်ခေါ်မှုပြန်သက်သာ၊ `false` ပြန်ပေးပါက စိန်ခေါ်မှုကို ထပ်ဆွဲယူ၊ `true` သို့မဟုတ် `undefined` ပြန်ပေးပါက ပြီးစီးမှု state သို့ဝင်ပြီး `CAP_DONE` ကို trigger လုပ်သည်။
- Popup: `captchaOpen(onSubmit, opt_li?)` သည် glass popup အတွင်း CAPTCHA ကို လည်ပတ်ပြီး `onSubmit` ကို တိုက်ရိုက်ဖြင့်ပို့သည်။ ပြီးစီးပါက `true` ပြန်ပေး၊ popup ပိတ်ခြင်း သို့မဟုတ် ပြင်ပ `CAP_SIGNAL` ဖြင့် abort လုပ်ပါက `undefined` ပြန်ပေးသည်။
- ပေါင်းစပ်ခြင်း: `captchaSolver(opt_li?)` သည် `[handler, abort]` FIFO အစဉ်လိုက် popup handler ကို ပြန်ပေးသည်။ `captchaSolve` သည် default instance ဖြစ်ပြီး `netConf([[NET_ON_CAPTCHA, captchaSolve]])` တွင် တိုက်ရိုက်ထည့်နိုင်သည်။ CAPTCHA request များကို တစ်ပြိုင်နက် trigger လုပ်သောအခါ FIFO အစဉ်အတိုင်း တစ်ခုချင်း popup ဖွင့်မည်။ စဉ်တန်းအတွင်း စောင့်ဆိုင်းနေသော call တစ်ခုကို `AbortSignal` ဖြင့် abort လုပ်ပါက လက်ရှိ popup ကို မဖြတ်တောက်ဘဲ ချက်ချင်းထွက်သွားမည်။ လက်ရှိ active call ကို abort လုပ်ခြင်း သို့မဟုတ် popup ကို ပိတ်ခြင်းဖြင့် နောက်စောင့်ဆိုင်းနေသော item သို့ ချက်ချင်းပြောင်းသွားမည်။
- Encode/Decode: `js/codec.js` သည် `@i18n.site/icode` မှ export ပြီးသော `challengeDecode` နှင့် `clickEncode` တို့ကို ပြန်လည်အသုံးပြုပြီး၊ coordinates များကို number array အဖြစ် တိုက်ရိုက်ပို့သည်။

## ရွေးချယ်စရာ constant များ (`[[键, 值], ...]`)

- `CAP_PATH`: စိန်ခေါ်မှု frame ကို ရယူရန် `POST` path သို့မဟုတ် address၊ default `/captcha`
- `CAP_CHALLENGE`: ယုံဆောင်နိုင်သော ဘိုင်နယ်စိန်ခေါ်မှု frame `Uint8Array`၊ parse မအောင်မြင်ပါက `CAP_PATH` သို့ အလိုအလျောက် ပြန်ဆုတ်မည်
- `CAP_DOM`: ယုံဆောင်နိုင်သော popup တပ်ဆင် container node
- `CAP_SIGNAL`: ယုံဆောင်နိုင်သော `AbortSignal`၊ abort သောအခါ popup ကို ပိတ်ပြီး in-flight request များကို ပြန်လည်ဖျက်မည်
- `CAP_DONE`: ယုံဆောင်နိုင်သော completion callback၊ အောင်မြင်မှု state ပြသပြီးသောအခါ trigger လုပ်မည်
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()` ပြန်ပေးသော tuple index constant များ
