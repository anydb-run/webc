# ပလက်ဂျင်အသုံးပြုနိုင်သော လိုဂ်အင်နှင့် account shell

`Auth` သည် လိုဂ်အင်၊ ယောက်ရ၊ မှတ်သမိတ် ပြန်ပြန်သတ်မှတ်ခြင်း popup များနှင့် embedded flow orchestration ကို တာဝန်ယူပြီး၊ ကိုယ်တိုင်တွင် specific channel၊ third-party ပလက်ဖောင်း သို့မဟုတ် account list implementation များ မပါဝင်ပါ။ state management၊ broadcast နှင့် protocol ကိန်းသေများသည် pure script module [user](../user/) တွင် ရှိပြီး၊ specific capability များသည် `use(...)` ဖြင့် on-demand တွဲဆက်အပ်ခြင်းခံရသည်：

- [AuthAccount](../AuthAccount/)：account များစာရင်း၊ account ပြောင်းလဲခြင်း၊ logout နှင့် account ဖျက်ရှုခြင်း
- [AuthMail](../AuthMail/)：email password လိုဂ်အင်၊ ယောက်ရနှင့် မှတ်သမိတ် ပြန်ပြန်သတ်မှတ်ခြင်း
- [AuthSms](../AuthSms/)：mobile password လိုဂ်အင်၊ SMS code လိုဂ်အင်၊ ယောက်ရနှင့် မှတ်သမိတ် ပြန်ပြန်သတ်မှတ်ခြင်း
- [AuthOauth](../AuthOauth/)：third-party account authorization လိုဂ်အင်

## ဖြည့်ဆည်းခြင်းနှင့် ပြောင်းလဲခြင်း

- ဖွင့်သည့်အခါ အကောင့်နှင့် ဖြည့်ဆည်းမှုမျက်နှာပြင်တို့ကို တစ်ပြိုင်နက်ဖတ်ရှုသည်။ ရှိပြီးသား အကောင့် snapshot ရှိပါက သက်ဆိုင်ရာအဆင့်သို့ တိုက်ရိုက်ဝင်သွားသည်။
- လက်ရှိအဆင့်၏ တက်ဘာတန်း၊ အောက်ခွဲမီနူးနှင့် ဝင်ရိုးစွန်းတို့ကို တစ်ပြိုင်နက်ဖြည့်ဆည်းပြီး [Load](../Load/) တစ်ခုကို အတူတကွအသုံးပြုသည်။ ဝင်ရောက်နည်းကို ပြောင်းလဲသည့်အခါ ဖြည့်ဆည်းပြီးသား တက်ဘာတန်းကို ဆက်လက်အသုံးပြုနိုင်ပြီး အဆင့်မှထွက်သွားပြီးနောက် နောက်ကျရောက်လာသော ရလဒ်များကို လျစ်လျူရှုသည်။
- တတိယပါတီဝင်ရောက်မှုကို အသုံးပြုသည့်အခါ အတည်ပြုချက်ခလုတ်နှင့် ဝင်ရောက်စာရွက်တို့ကို တစ်ပြိုင်နက်ဖြည့်ဆည်းသည်။ စာရွက်အသုံးပြုနိုင်သည့်အချိန်မှစ၍ အချက်အလက်များ ဝင်ရိုက်နိုင်ပြီး အတည်ပြုချက်ခလုတ် ဖြည့်ဆည်းမရပါက သီးသန့်ပြန်လည်ကြိုးစားနိုင်သည်။ တတိယပါတီဝင်ရောက်မှုသာ အသုံးပြုနိုင်သည့်အခါ ၎င်းကပင် ဖြည့်ဆည်းဆဲအချက်အလက်ကို ပြသသည်။
- ဖုန်းဇုန်ကုဒ်၊ အတည်ပြုကုဒ်နှင့် သဘောတူညီချက်အကြောင်းအရာတို့ကို လိုအပ်သည့်အချိန်တွင် ဖြည့်ဆည်းသည်။ ဖြည့်ဆည်းပြီးသား ဝင်ရောက်နည်းများကို ထပ်တလဲလဲပြောင်းလဲသည့်အခါ ကက်ရှ်ထဲမှ သိမ်းဆည်းထားသော အချက်အလက်များကို တိုက်ရိုက်ပြန်လည်အသုံးပြုသည်။

## အခြေခံ အသုံးပြုနည်း

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- login method တစ်ခုတည်းသာ enable ထားရင် (ဥပမာ `AuthMail` တစ်ခုတည်း registered လိုက်ရင်)၊ top တွင် `TabLine` switch bar မပြပါ။
- ယေါက်ရခြင်း သို့မဟုတ် မှတ်သမိတ် ပြန်လည်သတ်မှတ်ခြင်းအတွက် အသုံးပြုနိုင်သော channel တစ်ခုတည်းသာ ရှိပါက click လုပ်ပြီးနောက် သက်ဆိုင်ရာ form သို့ တိုက်ရိုက်ဝင်ရောက်ကာ channel ရွေးချယ်မှု page ကို skip လုပ်ပါ၊ channel နှစ်ခု သို့မဟုတ် ထို့ထက်ပိုရှိပါက dynamic ရွေးချယ်မှု page ကို display လုပ်ပါ၊ အသုံးပြုနိုင်သော channel မရှိပါက entry ကို hide လုပ်ပါ။
- `AuthAccount` registered မဟုတ်ရင်၊ ဖွင့်လိုက်ရင် login form သို့ တိုရိုသွားပြီး account list သို့ ပြန်သွား button မပြပါ။
- independent isolated instance က `authBind()` သုံးပြီး၊ `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` ကို return လုပ်ပါတယ်။

## Demo နှင့် capability switches

Demo page တွင်「account management」「email」「mobile password」「SMS」「third-party login」switches ငါးခု ပေးထားပြီး၊ real-time ဖြင့် `use(...)` ကို သုံးပြီး registered plugins များကို switch လုပ်ကာ navigation bar၊ registration/reset channel selection page နှင့် account list များ၏ ပြောင်းလဲမှုများကို verify လုပ်ရန် အသုံးပြုပါတယ်။
