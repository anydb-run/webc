# ဆိုက်တွင်း တောင်းဆိုမှုများကို ကိန်းရှင်ခြင်း

`webc add net` ကို run လုပ်ပြီး component ကို install လုပ်ပါ၊ `init(url)` ဖြင့် site ၏ request address ကို configure လုပ်ပါ။

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` သည် HTTP သို့မဟုတ် HTTPS URL string ပြည့်စုံသော value ကို accept လုပ်သည်။ Request path သည် `/` တစ်လုံးဖြင့် စတင်သည်၊ ဥပမာ `apiUrl('/user')`။ URL ကို configure မလုပ်ဘဲ call လျှင် error ပေါ်ပေါ်မည်။
- `setFetch(fn)` သည် transport function `(url, init) => Promise<Response>` ကို inject လုပ်သည်။ `langFetch` သည် send လုပ်မီ language header ကို ပြည့်စုံစေရန် ထပ်ဖြည့်သည်။
- `setOnError(fn)` ၏ callback သည် request address နှင့် status code သို့မဟုတ် error object ကို receive လုပ်သည်။ ကိုယ်တိုင် abort လုပ်ခြင်းဖြင့် error callback မ trigger ဖြစ်ပါ။
- Site က ထွက်ချိန်မှာ `offError()` ကို call လုပ်ပြီး callback ကို unregister လုပ်ပါ၊ `unset()` ကို call လုပ်ပြီး URL binding ကို release လုပ်ပါ။

## HTTP အင်တာဖေ့စ်၏ ပြန်လာတန်ဖိုးများ

`apiUrl(path)` သည် ပေါင်းစပ်ပြီးဖြစ်သော ပြည့်စုံသည့် ဝက်ဘ်လိပ်စာ စာတန်းကို ပြန်ပေးပါသည်။ အောက်ပါ တောင်းဆိုမှုဖန်ရှင်များအားလုံးသည် `(path, init?)` ကို လက်ခံပြီး မူလအားဖြင့် အထောက်အထားနှင့် လက်ရှိဘာသာစကား header တို့ကို ပါဝင်ပေးပါသည်။ `await` ဖြင့် ရလဒ်ကို ဖတ်ရှုပါ။

- `fReq` သည် မူလ `Response` ကို ပြန်ပေးပြီး response header သို့မဟုတ် stream ကို ဖတ်ရှုနိုင်ပါသည်။
- `fTxt` သည် အဓိကစာသား စာတန်းကို ပြန်ပေးပြီး အကြောင်းအရာမရှိပါက စာတန်းလွတ်ကို ပြန်ပေးပါသည်။
- `fJson` သည် ဖတ်ဖွင့်ပြီးဖြစ်သော JSON တန်ဖိုးကို ပြန်ပေးပြီး အကြောင်းအရာမရှိပါက `undefined` ကို ပြန်ပေးပါသည်။ ပုံစံမှားယွင်းပါက ဖတ်ဖွင့်မှုဆိုင်ရာ အမှားတစ်ခုကို ပစ်လွှတ်ပါသည်။
- `fBin` သည် `Uint8Array` ကို ပြန်ပေးပြီး အတည်ပြုကုဒ်ကဲ့သို့သော binary ဒေတာများကို ဖတ်ရှုရန် သင့်လျော်ပါသည်။
- `fRaw` သည် `[status, bytes]` ကို ပြန်ပေးပြီး ၎င်းတို့မှာ အရေအတွက်အခြေအနေကုဒ် နှင့် `Uint8Array` တို့ဖြစ်ပါသည်။ ၎င်းသည် စည်းမျဉ်းတစ်သားဖြင့် စစ်ဆေးသော HTTP အခြေအနေများနှင့် အမှားပြန်လည်ဆင်းသက်မှုများကို ဖြတ်သန်းပြီး ကွန်ရက်ဆိုင်ရာ အမှားများကို တိုက်ရိုက်ပစ်လွှတ်ပါသည်။

ပထမလေးဖန်ရှင်တို့သည် `fReq` ၏ အမှားကိုင်တွယ်မှုကို အတူတကွ အသုံးပြုပါသည်။ ကွန်ရက်တောင်းဆိုမှု မအောင်မြင်ပါက မူလအမှားကို ပစ်လွှတ်ပါသည်။ HTTP အခြေအနေသည် 2xx၊ 0၊ 301 သို့မဟုတ် 304 ဖြစ်ပါက response ကို ပြန်ပေးပြီး အခြားအခြေအနေများတွင် အမှားပြန်လည်ဆင်းသက်မှုကို ဖြစ်ပေါ်စေကာ မူလ `Response` ကို ပစ်လွှတ်ပါသည်။
