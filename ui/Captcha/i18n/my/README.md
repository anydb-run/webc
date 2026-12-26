# နက္ခတ်ကြယ် ပျံသန်း CAPTCHA

ဖြူနောက်ခံ card ပေါ်ရှိ လိမ္မော်ရောင် dynamic legend ကို ကြည့်ပါ။ အောက်ဘက် fighter ကို ဆွဲ၍ အတူတူ pattern ရှိ UFO ကို target ပြီး ဖိထား fire။ 4 ကြိမ် hit ဖြစ်မှ destroy လုပ်နိုင်မည်။ ပွဲတစ်ပွဲ 25 စက္ကန့်၊ မှား target ကို destroy လုပ်ခြင်း သို့မဟုတ် timeout ဖြစ်ပါက မေးခွန်းအသစ်သို့ ပြောင်းမည်။

- Touch screen တွင် လက်ဖျင်နှစ်ဖျင်ဖြင့် တစ်ပြိုင်နက် target ပြီး fire လုပ်နိုင်သည်။ Desktop တွင် fighter ကို drag ပြီး F ကို ဖိထားနိုင်သကဲ့သို့ slider ကို focus ပြီး arrow keys နှင့် space ကို အသုံးပြုနိုင်သည်။
- Focus ပျောက်သည့်အခါ sampling နှင့် rendering ရပ်တန့်မည်။ Countdown ဆက်လက်တွက်နေမည်၊ စာမျက်နှာသို့ ပြန်ရောက်သည့်အခါ timeout ဖြစ်နေပါက မေးခွန်းအသစ် ပြန်ယူမည်။
- Legend သည် dynamic SVG ဖြစ်သည်။ ဂိမ်းကို [Captcha3d](../Captcha3d) ဖြင့် render လုပ်ထားပြီး ဘာသာပြောင်းသည့်အခါ လက်ရှိမေးခွန်း၊ target ပြထားသည့်နေရာနှင့် progress တို့ကို ထိန်းသိမ်းထားမည်။

## ချိတ်ဆက်မှု

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` သည် `[id, hint, field]` ကို ပြန်ပေးသည်။ မေးခွန်းနံပါတ်သည် 16 ဘိုက်ဖြစ်ပြီး legend သည် SVG Blob ဖြစ်ကာ game data သည် Uint8Array ဖြစ်သည်။
- `submit(id, commands, trace, signal)` သည် `[PASS]` သို့မဟုတ် `[RETRY, next]` ကို ပြန်ပေးသည်။ နောက်ထပ်မေးခွန်းကို မပါဘဲ ချန်ထားပါက component က မေးခွန်းအသစ် ပြန်ယူမည်။ Network error တွင် တိုက်ရိုက် throw လုပ်မည်။
- `commands` သည် 50 ms တစ်ခါ ဘိုက်တစ်ခုစီ ဖြစ်သည်။ Trace သည် `[input type, elapsed ms, sample points]` ဖြစ်ပြီး အမှတ်တစ်ခုစီတွင် submit မှ မီလီစက္ကန့်အကွာအဝေး၊ canvas နှင့် နှိုင်းယှဉ် x/y ကိုဩဒိနိတ်နှင့် breakpoint flag တို့ ပါဝင်သည်။ ယခုမေးခွန်းကာလအတွင်းသာ full-page pointer ကို record လုပ်ပြီး အများဆုံး 63 အမှတ်အထိ ထိန်းသိမ်းမည်။ Move event မရရှိပါက point list သည် လွတ်နေမည်။
- `unmount()` ကို ခေါ်ဆို၍ listeners၊ animations၊ legend URL များနှင့် မပြီးဆုံးသေးသော requests တို့ကို cleanup လုပ်ပါ။ Modal ကို close လုပ်လျှင် false ပြန်ပေးပြီး pass ဖြစ်လျှင် true ပြန်ပေးမည်။

Local demo တွင် Worker အတွင်း Wasm ကို ခေါ်ဆိုထားပြီး ခလုတ်နှိပ်ခြင်းများကို စမ်းသပ်ရန် သင့်လျော်သည်။ Server-side verification လိုအပ်ပါက [Captcha.api](../Captcha.api) ကို အသုံးပြုပါ။
