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

- `hook(replay = false)` က `[on, emit]` ကို ပြန်ပေးသည်။ တူညီသော callback ကို ထပ်တလဲလဲ subscribe လုပ်သည့်အခါ တစ်ကြိမ်တည်းသာ register လုပ်သည်။ `replay` ကို ဖွင့်ပြီးနောက် အသစ် subscribe လုပ်သူများသည် နောက်ဆုံး trigger ဖြစ်ပွားခဲ့သည့် parameter များကို ချက်ချင်း ရရှိမည်
- `val(init)`：responsive value တစ်ခုကို ဖန်တီးပြီး `[get, set, sub]` ကို ပြန်ပေးသည်။ value မပြောင်းလဲသည့်အခါ `Object.is` မှတစ်ဆင့် အလိုအလျောက် notification ကို လျစ်လျူရှုသည်
- `calc(dep_li, fn)`：dependent signal list အပေါ် အခြေခံ၍ derived value ကို တွက်ချက်ပြီး `[get, unmount, sub]` ကို ပြန်ပေးသည်
- `bind(src, fn)`：callback ကို ချက်ချင်းတစ်ကြိမ် အကောင်အထည်ဖော်ပြီး ပြောင်းလဲမှုများကို subscribe လုပ်သည်။ unsubscribe လုပ်ရန် function ကို ပြန်ပေးသည်

## ရွေးချယ်နိုင်သော callback များကို register နှင့် unregister လုပ်ခြင်း

`setter(apply)` သည် option တစ်ခု သို့မဟုတ် အတူတကွ အစားထိုးမည့် callback များစုတစ်စုအတွက် register function တစ်ခုကို ဖန်တီးပေးသည်။ ဥပမာအားဖြင့် `let onError` နှင့် `const setOnError = setter((fn) => (onError = fn))` ဖြစ်သည်။ `setOnError(fn)` ကို ခေါ်သည့်အခါ ယခုတစ်ကြိမ် register လုပ်ထားသည့် unregister function ကို ပြန်ပေးသည်။ တူညီသော function ကို ထပ်တလဲလဲ set လုပ်သည့်အခါ ယခင် unregister function သည် မူရင်း registration ကို ဖျက်မည်မဟုတ်ပေ။ `setOnError(null)` သည် callback ကို ရှင်းလင်းပေးသည်။ parameter များစွာပါသော registration များတွင် `apply` သည် မူလအစဉ်အတိုင်း parameter အားလုံးကို လက်ခံပြီး unregister လုပ်သည့်အခါ အစုတစ်စုလုံးကို ရှင်းလင်းပေးသည်။

## တစ်ကြိမ်တည်း ခေါ်ဆိုမည့် option များ

`optionsNew(define, defaults)` သည် ခေါ်ဆိုမှုတစ်ခုစီအတွက် သီးခြား option များကို ဖန်တီးပေးသည်။ `define(update)` သည် နာမည်ပါသော setting method များစုတစ်စုကို ပြန်ပေးပြီး `update` သည် လက်ရှိ instance ကို update လုပ်ကာ ၎င်းကို ပြန်ပေးသည်။ အသုံးပြုပုံကို [Markdown ပုံဖော်ခြင်း](https://webc.site/zh/ui/markdown) တို့တွင် ကြည့်ရှုနိုင်သည်။

## Tab များကြား broadcast လုပ်ခြင်း

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` သည် browser ၏ မူလ `BroadcastChannel` ကို အသုံးပြုသည်။ `post(data)` သည် တူညီသော origin နှင့် channel name ရှိသည့် အခြား instance များထံ သတင်းပို့သည်။ ယင်း instance ကိုယ်တိုင် ပို့လိုက်သော သတင်းကို မလက်ခံပေ။ `on(fn)` သည် unbind function ကို ပြန်ပေးပြီး `close()` သည် channel ကို ပိတ်သည်။
