# မူလအပေါ်တွင် ပြင်ဆင်ပြီး သိမ်းဆည်းခြင်း

ဘယ်ဘက်တွင် field အမည်နှင့် လက်ရှိ value ပြထားပြီး၊ value သက်သက်ဖြစ်လျှင် field အမည်သာ ပြပါသည်။ pencil ကို နှိပ်၍ form ဖွင့်ပါ၊ Enter နှိပ်၍ save သို့မဟုတ် Esc နှိပ်၍ cancel ပါ။ field validation ကို [Input](https://webc.site/zh/ui/Input) က ကိုင်တွယ်ပါသည်။ submit ကို reject သို့မဟုတ် request exception ဖြစ်ပါက action button အပေါ်တွင် prompt ပြပြီး၊ ပြန်လည် submit လုပ်နိုင်ရန် draft ကို ထိန်းထားပါသည်။

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('မြို့')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('တည်ရှိသော မြို့', 'မြို့အမည် ရေးပါ')
```

- `EditRow(dom, value, editor, onSaved?, render?)` သည် လက်ရှိ string နှင့် editor ကို လက်ခံပါသည်။ default အနေဖြင့် text အဖြစ် ပြထားပြီး၊ `render(dom, value)` မှတစ်ဆင့် avatar စသည့်အကြောင်းများကိုလည်း ပြနိုင်သည်။ optional cleanup function တစ်ခု ပြန်လည်ပေးပါသည်။
- `editor(form, value)` သည် `[initial input box, submit, unmount]` ကို ပြန်လည်ပေးပါသည်။ submit သည့်အခါ `submit()` ကို ခေါ်ဆိုပြီး၊ အောင်မြင်လျှင် မသစ် display string ပြန်လည်ပေးကာ၊ reject လျှင် `null` ပြန်လည်ပေးပြီး၊ exception ကို တိုက်ရိုက် throw ပါသည်။ async submit ကို ထောက်ခံပြီး၊ မအောင်မြင်လျှင် input ကို ထိန်းထားပါသည်။
- `init(title, invalid?, action?)` သည် field အမည်၊ reject prompt နှင့် icon prompt ကို ပြန်လည် update ပြီး၊ ပြင်ဆင်နေသော content ကို ထိန်းထားပါသည်။ external button မှ `start(button)` ကို ခေါ်ဆို၍ editing ကို စတင်နိုင်ပါသည်။
- အောင်မြင်ပြီးနောက် `onSaved(value)` ကို ခေါ်ဆိုပါသည်။ `unmount()` ကို ခေါ်ဆို၍ form နှင့် display content များကို ပြန်လည်ရှင်းလင်းပြီး၊ submit သွားပြီးသော save သည် caller ကို အသိပေးခြင်းကို ဆက်လက် ပြုလုပ်ပါသည်။

## Display row နှင့် form ကို သီးသန့် အသုံးပြုခြင်း

- `editLine(dom, onEdit, pos?)` သည် display row ကို ပြန်လည်ပေးပါသည်။ `init(title, value, action)` ကို ခေါ်ဆို၍ text ကို update ပါ။ ဘယ်ဘက်ရှိ `leading` တွင် avatar ကို mount နိုင်ပြီး၊ `current` တွင် လက်ရှိ value ပြပါသည်။ pencil ကို အသုံးပြု၍ [Pop](https://webc.site/zh/ui/Pop) ဖြင့် action prompt ပြထားပြီး၊ position ကို default ဘယ်ဘက်တွင် ထားပါသည်။ pencil ကို နှိပ်လျှင် `onEdit` ကို ခေါ်ဆိုပြီး၊ page ကို ထွက်သွားလျှင် `unmount()` ကို ခေါ်ဆိုပါသည်။
- `editForm(dom, editor, value, onSaved, onCancel)` သည် သတ်မှတ်ထားသော container အတွင်း form ကို mount ပြီး၊ `[init, unmount]` ကို ပြန်လည်ပေးပါသည်။ `init(invalid)` ကို ခေါ်ဆို၍ reject prompt ကို set ပါ။ editor သည် သုံးချက်ပြားနာမည်အဖြစ် save button ကို လက်ခံနိုင်ပြီး၊ content ပြည့်စုံမတိုင်မီ `disabled` ကို set နိုင်ပါသည်။
- short text တစ်မျိုးကိုသာ ပြင်ဆင်လိုလျှင် [InlineEdit](https://webc.site/zh/ui/InlineEdit) ကို တိုက်ရိုက် အသုံးပြုနိုင်ပါသည်။
