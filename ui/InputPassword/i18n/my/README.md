# ပရိုင်းဖော်ပြနိုင်သော input

`webc add InputPassword` ကို လည်ပတ်ပါ။ component သည် [Input](https://webc.site/zh/ui/Input) ၏ floating label နှင့် native input ကို ပြန်သုံးသည်။ ညာဘက်ရှိ မျက်လုံး icon ကို နှိပ်၍ ဖော်ပြခြင်းနှင့် ဖျောက်ထားခြင်းကို ပြောင်းလဲနိုင်ပြီး ဝင်ရိုးစွဲတန်ဖိုးနှင့် cursor တည်နေရာကို ထိန်းသိမ်းထားသည်။

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('ပရိုင်းအသစ်', 'ပရိုင်းအသစ်ကို ဝင်ရိုက်ပါ')
```

- `InputPassword(dom, value?, cls?)` သည် မူလအားဖြင့် ပရိုင်းကို ဖျောက်ထားပြီး စတင်တန်ဖိုးမှာ ဟာသဖြစ်သည်။ `cls` သည် `Sm`၊ `Err` စသည့် [Input styleများ](https://webc.site/zh/ui/Input) ကို ထောက်ပံ့သည်။
- လိုဂင်တွင် မူလအားဖြင့် `current-password` ကို အသုံးပြုသည်။ မှတ်ပုံတင်ခြင်း သို့မဟုတ် ပရိုင်းပြန်သတ်မှတ်ခြင်းတွင် `input.autocomplete` ကို `new-password` အဖြစ် သတ်မှတ်ပါ။
- `init(label, hint?)` သည် label နှင့် focus hint တို့ကို တစ်ကြိမ်တည်း update လုပ်ပြီး hint ကို ချန်လှပ်ပါက ယခင် hint ကို ဖျက်သည်။ `$i18n` callback တွင် ခေါ်ဆိုနိုင်သည်။ ကြည့်ရှုရန် button ၏ screen reader စာသားကို component ကိုယ်တိုင် update လုပ်သည်။
- `input.disabled = true` ဟု သတ်မှတ်သောအခါ ကြည့်ရှုရန် button ကို ဖျောက်ထားသည်။ `unmount()` ကို ခေါ်ဆိုခြင်းဖြင့် ပရိုင်းကို သန့်စင်ပြီး node နှင့် listener များကို ဖျက်သည်။
