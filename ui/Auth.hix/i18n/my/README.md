# RPC သည် ဝင်ရောက်ခွင့်လိုအပ်သောအခါ ဝင်ရောက်ခွင့်ပေါက်မျက်နှာကို အလိုအလျောက်ဖွင့်ရန်

`webc add Auth.hix` ကို လုပ်ဆောင်၍ [Auth](https://webc.site/zh/ui/Auth) နှင့် RPC adapter ကို တပ်ဆင်ပါ။ ဝက်ဘ်ဆိုက်တစ်ခုလုံးတွင် [api ၏ init(url)](https://webc.site/zh/ui/api) ကို ခေါ်ယူပြီးဖြစ်ပါက အကောင့်စီမံခန့်ခွဲမှုကိုသာ စတင်ပြီး ဝင်ရောက်ခွင့်နည်းလမ်းကို ရွေးချယ်ရန်လိုအပ်ပြီး popup ကို ထပ်တလဲလဲ ချိတ်ဆက်စရာမလိုပါ။

## သီးခြားချိတ်ဆက်ခြင်း

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## အကောင့် interface ၏ ပြန်လည်တန်ဖိုး

Adapter သည် [Auth ၏ အကောင့် interface](https://webc.site/zh/ui/Auth) ကို တိုက်ရိုက်အသုံးပြုသည်။ ချိတ်ဆက်မှုမှ ဖန်တီးထားသော RPC ကို အသုံးပြုသည့်အခါ အောက်ပါ function များသည် အောင်မြင်ပြီးနောက် အောက်ပါရလဒ်များကို ပြန်ပေးသည်။

- `accountLi()` သည် `[uid, name, state, method, account?, avatar?]` များဖြင့် ဖွဲ့စည်းထားသော array ကို ပြန်ပေးပြီး ခလုတ်ရှုပ်ထွေးမှုမရှိပါက `[]` ကို ပြန်ပေးသည်။ တတိယပါတီအကောင့်များ၏ `method` သည် platform ID ဖြစ်ပြီး platform အမည်ကို frontend မှ ဘာသာပြန်သည်။ ရွေးချယ်နိုင်သော `avatar` သည် ပုံတူဓာတ်ပုံလိပ်စာဖြစ်သည်။
- `loginEmail(email, password)` နှင့် `switchAccount(uid)` တို့သည် `[uid, name]` ကို ပြန်ပေးသည်။ ဖုန်းလုံးဝှက်စာ၊ SMS နှင့် တတိယပါတီဝင်ရောက်ခွင့်တို့ကလည်း ဤပုံစံကို အသုံးပြုသည်။
- `signout(uid)`၊ `signoutAll()` နှင့် `forget(uid)` တို့သည် `ACCEPTED`（1）ကို ပြန်ပေးသည်။ လုပ်ဆောင်ချက်ကို ပယ်ချခံရပါက `REJECTED`（0）ကို ပြန်ပေးပြီး ဝင်ရောက်ခွင့်ယူစဉ် အကောင့်မှတ်ပုံတင်မထားပါက `NOT_REGISTERED`（-1）ကို ပြန်ပေးသည်။ တောင်းဆိုမှုတွင် အမှားဖြစ်ပေါ်ပါက တိုက်ရိုက်ပုံဖော်ပေးသည်။

## ဝင်ရောက်ခွင့် popup နှင့် မူလတောင်းဆိုမှု

- `authHix()` သည် `authDialog` ကို RPC နှင့် ချိတ်ဆက်ပေးသည်။ ကိုယ်ပိုင် popup ကို ဖန်တီးသည့်အခါ `init(dialog)` ကို ခေါ်ယူပါ။ နည်းလမ်းနှစ်မျိုးစလုံးတွင် logout function ကို ပြန်ပေးသည်။
- `dialog()` သည် `[result, close]` ကို ပြန်ပေးသည်။ ဝင်ရောက်ခွင့်အောင်မြင်ပါက `await result` မှ `[uid, name]` ကို ရရှိပြီး ပိတ်သည့်အခါ `false` ကို ရရှိသည်။ `close()` သည် interface ကိုသာ ပိတ်ပေးပြီး တင်ပြပြီးသား ဝင်ရောက်ခွင့်လုပ်ဆောင်ချက်များကို ဆက်လက်အကောင်အထည်ဖော်ပေးသည်။
- `NeedSignin` ကို ရရှိသည့်အခါ တစ်ပြိုင်နက်တည်း တောင်းဆိုမှုများသည် popup တစ်ခုကို အတူတကွ အသုံးပြုကြသည်။ တောင်းဆိုမှုတစ်ခုစီသည် မူလအခြေအနေအတိုင်း အောင်မြင်မှုမရှိဘဲ ဆက်လက်ရှိနေပြီး ဝင်ရောက်ခွင့်အောင်မြင်ပြီးနောက် business logic က ပြန်လည်ကြိုးစားမည်/မကြိုးစားမည်ကို ဆုံးဖြတ်သည်။ အကောင့်စီမံခန့်ခွဲမှုကို မစတင်ထားသေးပါက popup မဖွင့်ပါ။
- ဆိုက်ပြောင်းသည့်အခါ `offDialog()` ကို ခေါ်ယူ၍ popup ကို ပိတ်ပြီး ချိတ်ဆက်မှုကို ဖျက်ပါ။ ထို့နောက် `offEmail()`၊ `offAccounts()` နှင့် `offRpc()` တို့ကို ခေါ်ယူ၍ အခြား configuration များကို လွတ်မြောက်ပေးပါ။
