# ပလက်ဂျင်အသုံးပြုနိုင်သော လိုဂ်အင်နှင့် account shell

`Auth` သည် လိုဂ်အင်၊ ယောက်ရ၊ မှတ်သမိတ် ပြန်ပြန်သတ်မှတ်ခြင်း popup များနှင့် embedded flow orchestration ကို တာဝန်ယူပြီး၊ ကိုယ်တိုင်တွင် specific channel၊ third-party ပလက်ဖောင်း သို့မဟုတ် account list implementation များ မပါဝင်ပါ။ state management၊ broadcast နှင့် protocol ကိန်းသေများသည် pure script module [user](../user/) တွင် ရှိပြီး၊ specific capability များသည် `use(...)` ဖြင့် on-demand တွဲဆက်အပ်ခြင်းခံရသည်：

- [AuthAccount](../AuthAccount/)：account များစာရင်း၊ account ပြောင်းလဲခြင်း၊ logout နှင့် account ဖျက်ရှုခြင်း
- [AuthMail](../AuthMail/)：email password လိုဂ်အင်၊ ယောက်ရနှင့် မှတ်သမိတ် ပြန်ပြန်သတ်မှတ်ခြင်း
- [AuthSms](../AuthSms/)：mobile password လိုဂ်အင်၊ SMS code လိုဂ်အင်၊ ယောက်ရနှင့် မှတ်သမိတ် ပြန်ပြန်သတ်မှတ်ခြင်း
- [AuthOauth](../AuthOauth/)：third-party account authorization လိုဂ်အင်

registered မဟုတ်သည်ဖြစ်စေ သို့မဟုတ် သက်ဆိုင်ရာ step ကို ဖွင့်ထားခြင်းမရှိသည်ဖြစ်စေ `InputPhone`၊ `DropBar`၊ `DropChoice`၊ `ManageList`၊ `Pop`၊ `Scroll`၊ `Avatar`၊ `TabLine`၊ `InputCode` နှင့် `BoxMd` များကို load မလုပ်ပါ၊ loading ကြားအချိန်တစ်လျှောက် [Load](../Load/) ကို တစ်ပြေးတည်း display လုပ်ပါ။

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
