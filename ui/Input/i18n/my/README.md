# ဖလိုတင်းလေဘယ် လစ်ကွစ်ဂလတ်စ် ဝင်ရိုးဘောင်

CSS သက်သက်ဖြင့် ဖန်တီးထားသော floating label ဝင်ရိုးဘောင်ဖြစ်သည်။ အကြောင်းအရာ မရေးသွင်းသေးလျှင် label သည် အလယ်တွင်နေပြီး placeholder hint အဖြစ် ပြသကာ၊ focus လုပ်ထားခြင်း သို့မဟုတ် အကြောင်းအရာ ရှိနေလျှင် ချောမွေ့စွာ scale-up လုပ်ပြီး အပေါ်ဘက်သို့ float-up ဆွဲယူကာ top label အဖြစ် ပြသသည်။ ထို့ပြင် lightweight mount function ကိုလည်း ထုတ်ပေးထားပြီး ဘာသာပြောင်းလဲသည့်အခါ input content နှင့် focus မပျောက်စေဘဲ label နှင့် hint များကို နေရာတည်းမှ refresh ပေးသည်။

## ချိတ်ဆက်အသုံးပြုရာတွင် အဓိကအချက်များ

Mount လုပ်ရာတွင် container သာလိုအပ်သည်။ မူလအားဖြင့် အကြောင်းအရာမဲ့ text box တစ်ခု ဖန်တီးပေးသည်။ `init(label, hint?)` ဖြင့် floating label နှင့် focus hint ကို တစ်ကြိမ်တည်း သတ်မှတ်နိုင်ပြီး၊ input value၊ မဖြစ်မနေထည့်ရမည့်အခြေအနေနှင့် disable အခြေအနေတို့ကို မူလ input box မှတစ်ဆင့် တိုက်ရိုက်ထိန်းချုပ်နိုင်သည်။ form ကိုဖယ်ရှားမည့်အခါ `unmount()` ကို ခေါ်သုံးပါ။

password အတွက် [InputPassword](https://webc.site/zh/ui/InputPassword) ကို အသုံးပြုနိုင်ပြီး၊ verification code အတွက် [InputCode](https://webc.site/zh/ui/InputCode) ကို အသုံးပြုနိုင်သည်။ password box နှင့် existing account နှင့် ချိတ်ဆက်ထားသော verification code box နှစ်မျိုးစလုံးက `[input, init, unmount]` ကို ပြန်ပေးသည်။

## အသုံးပြုပုံနမူနာ

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Static HTML စာမျက်နှာတွင်လည်း အောက်ပါ structure ကို တိုက်ရိုက်ရေးသား၍ pure CSS styles များကို ပြန်လည်အသုံးပြုနိုင်သည်-

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## interface နှင့် parameter များ

- `Input(dom, val = '', type = 'text', cls = '')`：`dom` တွင် `<label class="Input">` ကို mount လုပ်ပြီး `[ipt, init, unmount]` ကို ပြန်ပေးသည်။
- `ipt`：native `<input>` element ဖြစ်သဖြင့် `.value` ကို တိုက်ရိုက်ဖတ်/ရေးနိုင်သကဲ့သို့ `.disabled = true` ဟုလည်း set လုပ်နိုင်သည်
- `init(label, hint?)` ဖြင့် input value နှင့် focus အခြေအနေကို ထိန်းသိမ်းထားရင်း text ကို နေရာတည်းမှာပင် အသစ်ပြောင်းနိုင်သည်။ hint ကိုဖြတ်တောက်ထားပါက ယခင် hint ကို ဖယ်ရှားပြီး CSS state switch အတွက် လိုအပ်သော space ကို ထိန်းသိမ်းထားသည်။
- `unmount()`：node ကို unmount လုပ်ပြီး cleanup ပေးသည်

## style class များနှင့် state ဆိုင်ရာ ရှင်းလင်းချက်များ

- `.Input`：default အား `52px` အမြင့်ရှိ liquid glass floating label ဝင်ရိုးဘောင်ဖြစ်ပြီး RTL logical positioning နှင့် hover focus glow တို့ကို support လုပ်သည်
- `.Input.Sm`：compact type `42px` အမြင့်နှင့် `10px` border-radius ရှိပြီး toolbar များနှင့် form combined rows များအတွက် သင့်လျော်သည်
- `.Input.Mono`：input content ကို monospace font `--font-mono` သို့ ပြောင်းလဲပြီး label ကိုမူ regular sans-serif font ဖြင့် ထိန်းသိမ်းထားသည်
- `.Input.Err`：error validation state ဖြစ်ပြီး border၊ focus glow၊ cursor နှင့် floating label တို့အားလုံးကို alert red သို့ တစ်ပြိုင်နက် ပြောင်းလဲသည်
- `input:disabled`：disabled state တွင် semi-transparent gray background နှင့် disabled cursor ကို အလိုအလျောက် display လုပ်သည်

## ချိတ်ဆက်ထားသော input box များ

- `.InputStack` သည် form controls များကို ဒေါင်လိုက်စီစဉ်ပေးပြီး error hint များကို သက်ဆိုင်ရာ input box နှင့် အနီးတစ်ဝိုက်တွင် ချက်ချင်းပြသနိုင်သည်။ `--input-gap` ဖြင့် spacing ကို ပြောင်းလဲနိုင်သည်။
- `.InputRow` သည် input box များကို area code selector၊ verification code button စသည့် controls များနှင့် အတွဲလိုက်ပြသပြီး input box က ကျန်နေရာအားလုံးကို သိမ်းဆည်းသည်။
- `Input/action.js` မှ `inputAction` ကို မူလအားဖြင့် import လုပ်ပြီး [Btn](https://webc.site/zh/ui/Btn) နှင့် အတူတကွ အသုံးပြုနိုင်သည်။ `inputAction(dom, icon, value?, type?, cls?)` က `{ input, init, row, button, unmount }` ကို ပြန်ပေးသည်။ button အတွက် icon class name ကို ပေးပြီး button ၏ accessibility name နှင့် click behavior ကို သတ်မှတ်နိုင်သည်။ password toggle နှင့် date picker တို့ကလည်း ဤဖွဲ့စည်းပုံကို အသုံးပြုသည်။
- ချိတ်ဆက်ထားသော row တွင် `.InputGroup` ကို ထည့်သွင်းပါက error hint များသည် row တစ်ခုလုံး၏ အောက်ဘက်တွင် ပြသမည်ဖြစ်သည်။ area code၊ verification code button နှင့် password toggle တို့မှာမူ ယခင်နေရာတွင်ပင် ရှိနေမည်ဖြစ်သည်။

## Error hint များ

input လုပ်နေစဉ်တွင် ယခင် hint ကို ဖျောက်ထားသည်။ ဖြည့်စွက်ထားပြီးသား content ကို blur ဖြစ်သောအခါ format စစ်ဆေးမည်ဖြစ်ပြီး၊ မဖြစ်မနေထည့်ရမည့် empty field များကို submit လုပ်ခြင်း သို့မဟုတ် `reportValidity()` ခေါ်သုံးခြင်းအခါ hint ပြသမည်ဖြစ်သည်။ field အများအပြားတွင် error တစ်ပြိုင်နက် ဖြစ်ပေါ်ပါက focus ကို ပထမဆုံး error field သို့ ပြန်ပို့သည်။ hint ကို `aria-errormessage` မှတစ်ဆင့် input box နှင့် ဆက်သွယ်ပြီး existing `aria-describedby` ကို ထိန်းသိမ်းထားသည်။

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Username တွင် @ ပါဝင်၍မရ' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Username')
inputRequired(name)
```

- `inputRequired(input)` ဖြင့် မဖြစ်မနေထည့်ရမည့်အခြေအနေကို သတ်မှတ်နိုင်သည်။ custom format မရှိသော standard text box များတွင် whitespace သက်သက်ဖြင့် ဖြည့်သွင်းခြင်းကိုလည်း တားဆီးပေးသည်။ password တွင်မူ user ထည့်သွင်းထားသော space များကို ထိန်းသိမ်းထားသည်။
- `inputValidity(input, message, show?)` ဖြင့် မူလ validation ကို ချက်ချင်း update လုပ်ပြီး လက်ရှိပြသထားသော hint ကို ပြန်ပေးသည်။ input လုပ်နေစဉ်တွင် `false` ပေးခြင်းဖြင့် hint ပြသခြင်းကို နှောင့်နှေးနိုင်ပြီး၊ file မှားရွေးချယ်ခြင်းကဲ့သို့ ချက်ချင်း hint ပြသရန်လိုသောအခြေအနေများတွင် `true` ပေးနိုင်သည်။ ဘာသာစကားပြောင်းသောအခါ ပြသမှုအခြေအနေကို ထိန်းသိမ်းထားရန် တတိယ parameter ကို ဖြတ်တောက်နိုင်သည်။ empty string ပေးခြင်းဖြင့် custom error ကို ဖယ်ရှားနိုင်ပြီး မူလ required နှင့် format checks များမှာမူ ဆက်လက်အလုပ်လုပ်နေမည်ဖြစ်သည်။
- `Input` သည် hint ကို အလိုအလျောက် ချိတ်ဆက်ပေးသည်။ သီးခြားမူလ controls များတွင် mount လုပ်ပြီးနောက် `const unbind = inputFeedback(input)` ကို ခေါ်သုံးနိုင်သည်။ ဥပမာအားဖြင့် avatar file selector တွင် အသုံးပြုနိုင်သည်။ ဖယ်ရှားမည့်အခါ `unbind()` ကို ခေါ်သုံးပါ။
- field အများအပြား၏ ရလဒ်ဖြင့် ဆုံးဖြတ်ရသောအခြေအနေများအတွက် `errorBox('EditError')` ဖြင့် form-level hint node တစ်ခု ဖန်တီးနိုင်သည်။ form က error ဖြစ်သောအခါ ထိုနေရာတွင် text ကို ရေးသားပေးပြီး input ကို ပြန်ဖြည့်ခြင်း သို့မဟုတ် ပြန်လည်ကြိုးစားခြင်းအခါ clear လုပ်ပေးသည်။ network error နှင့် save failure တို့သည် field များ၏ မူလ validity အခြေအနေကို ပြောင်းလဲမည်မဟုတ်ပေ။
