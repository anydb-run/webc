# အလွန်ရိုးရှင်းသော responsive value container နှင့် derived subscription

အမှီအခိုကင်းသော pure function responsive signal container ဖြစ်ပြီး state container၊ derived computation နှင့် side effect binding တို့ကို ပံ့ပိုးပေးသည်။

## အသုံးပြုနည်းဥပမာ

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Export လုပ်ထားသော interface များ

- `hook(replay = false)`：`Set` အခြေပြု မော်ဂျူးပုံစံ စာရင်းသွင်းမှုဘတ်စ် `[on, emit]` ကို ဖန်တီးသည်။ `replay` ကို ဖွင့်ထားသည့်အခါ နောက်ပိုင်း စာရင်းသွင်းသူများသည် နောက်ဆုံးဖြစ်ပေါ်ခဲ့သော ပါရာမီတာများကို ချက်ချင်းရရှိမည်။
- `val(init)`：responsive value တစ်ခုကို ဖန်တီးပြီး `[get, set, sub]` ကို ပြန်ပေးသည်။ value မပြောင်းလဲသည့်အခါ `Object.is` မှတစ်ဆင့် အလိုအလျောက် notification ကို လျစ်လျူရှုသည်
- `calc(dep_li, fn)`：dependent signal list အပေါ် အခြေခံ၍ derived value ကို တွက်ချက်ပြီး `[get, unmount, sub]` ကို ပြန်ပေးသည်
- `bind(src, fn)`：callback ကို ချက်ချင်းတစ်ကြိမ် အကောင်အထည်ဖော်ပြီး ပြောင်းလဲမှုများကို subscribe လုပ်သည်။ unsubscribe လုပ်ရန် function ကို ပြန်ပေးသည်
