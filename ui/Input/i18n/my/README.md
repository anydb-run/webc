# ဖလိုတင်းလေဘယ် လစ်ကွစ်ဂလတ်စ် ဝင်ရိုးဘောင်

CSS သက်သက်ဖြင့် ဖန်တီးထားသော floating label ဝင်ရိုးဘောင်ဖြစ်သည်။ အကြောင်းအရာ မရေးသွင်းသေးလျှင် label သည် အလယ်တွင်နေပြီး placeholder hint အဖြစ် ပြသကာ၊ focus လုပ်ထားခြင်း သို့မဟုတ် အကြောင်းအရာ ရှိနေလျှင် ချောမွေ့စွာ scale-up လုပ်ပြီး အပေါ်ဘက်သို့ float-up ဆွဲယူကာ top label အဖြစ် ပြသသည်။ ထို့ပြင် lightweight mount function ကိုလည်း ထုတ်ပေးထားပြီး ဘာသာပြောင်းလဲသည့်အခါ input content နှင့် focus မပျောက်စေဘဲ label နှင့် hint များကို နေရာတည်းမှ refresh ပေးသည်။

## အသုံးပြုပုံနမူနာ

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Static HTML စာမျက်နှာတွင်လည်း အောက်ပါ structure ကို တိုက်ရိုက်ရေးသား၍ pure CSS styles များကို ပြန်လည်အသုံးပြုနိုင်သည်-

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## interface နှင့် parameter များ

- `Input(dom, val = '', type = 'text', cls = '')`：`dom` တွင် `<label class="Input">` ကို mount လုပ်ပြီး `[ipt, set, unmount]` ကို ပြန်ပေးသည်
- `ipt`：native `<input>` element ဖြစ်သဖြင့် `.value` ကို တိုက်ရိုက်ဖတ်/ရေးနိုင်သကဲ့သို့ `.disabled = true` ဟုလည်း set လုပ်နိုင်သည်
- `set(label, hint?)`：floating label text ကို နေရာတည်းမှ update လုပ်သည်။ `hint` ကို ပေးထားပါက focus လုပ်ထားစဉ်၏ secondary hint ကို တစ်ပြိုင်နက် update လုပ်ပေးသည်။ (`hint` မပေးထားသို့မဟုတ် empty value ဖြစ်လျှင် CSS state toggle ကို ဖြစ်ပေါ်စေရန် `' '` ကို အလိုအလျောက် preserve ထားသည်)
- `unmount()`：node ကို unmount လုပ်ပြီး cleanup ပေးသည်

## style class များနှင့် state ဆိုင်ရာ ရှင်းလင်းချက်များ

- `.Input`：default အား `52px` အမြင့်ရှိ liquid glass floating label ဝင်ရိုးဘောင်ဖြစ်ပြီး RTL logical positioning နှင့် hover focus glow တို့ကို support လုပ်သည်
- `.Input.Sm`：compact type `42px` အမြင့်နှင့် `10px` border-radius ရှိပြီး toolbar များနှင့် form combined rows များအတွက် သင့်လျော်သည်
- `.Input.Mono`：input content ကို monospace font `--font-mono` သို့ ပြောင်းလဲပြီး label ကိုမူ regular sans-serif font ဖြင့် ထိန်းသိမ်းထားသည်
- `.Input.Err`：error validation state ဖြစ်ပြီး border၊ focus glow၊ cursor နှင့် floating label တို့အားလုံးကို alert red သို့ တစ်ပြိုင်နက် ပြောင်းလဲသည်
- `input:disabled`：disabled state တွင် semi-transparent gray background နှင့် disabled cursor ကို အလိုအလျောက် display လုပ်သည်
