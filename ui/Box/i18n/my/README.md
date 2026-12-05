# မော်ဒယ်ပေါ့အပ်ဘောက်（အဖုံး overlay၊ ပိတ်ရန် button နှင့် Esc ဖြင့်ပိတ်ခြင်းကို ခွင့်မဲ့）

အလယ်တွင်ထားသော frosted-glass မော်ဒယ် overlay၊ ကိုယ်တိုင်သတ်မှတ် card အကြောင်းအရာနှင့် ပိတ်ခြင်း callback တို့ကို ခွင့်မဲ့။

## အသုံးပြုမှု နမူနာ

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'အသိပေးချက်')
  $add(card, title)
  return () => {}
})
```

## ခါရာမီတာ ဖွင့်ချက်

- `render(card, boxClose)`：ပေါ့အပ်ဘောက် အကြောင်းအရာကို တပ်ဆင်ပြီး cleanup closure ပြန်ကူးနိုင်သည်
- `dom`：တပ်ဆင်ရန် target container၊ default အဖြစ် `$root()` ကို အသုံးပြုသည်
- `cls`：root node `.Box` သို့ ပေါင်းထည့်ရန် extra class（ဥပမာ `Wide` wide ပေါ့အပ်ဘောက်）
- `onClose`：ပေါ့အပ်ဘောက် ပိတ်ပြီးနောက် အသိပေး callback
- `closable`：အဖုံး overlay၊ အပေါ်အညာထောင့် button နှင့် `Esc` ဖြင့် ပိတ်ခွင့်ရှိမရှိ၊ default `true`
