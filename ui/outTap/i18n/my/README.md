# အစိတ်အပိုင်းအပြင်ဘက်တွင် နှိပ်မိမှုကို စောင့်ကြည့်ခြင်း

စာမျက်နှာပေါ်တွင် နှိပ်မိသည့် event ကို စောင့်ကြည့်ပြီး၊ နှိပ်မိသည့်နေရာသည် သတ်မှတ်ထားသော root node အတွင်းမဟုတ်ပါက callback ကို trigger လုပ်သည်။ floating layer၊ dropdown menu ကို ပိတ်ရန် အသုံးဝင်သည်။

## အသုံးပြုနမူနာ

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## ပါရာမီတာများနှင့် ပြန်အမ်းတန်ဖိုးများ

- `root`：နယ်နိမိတ် container node ဖြစ်ပြီး၊ ၎င်းအတွင်းတွင် နှိပ်မိပါက callback ကို trigger မလုပ်ပေ
- `fn(event)`：အပြင်ဘက်နေရာတွင် နှိပ်မိသည့်အခါ trigger လုပ်သည့် callback function
- global click listener ကို ဖယ်ရှားရန် အသုံးပြုနိုင်သော cleanup function ကို ပြန်အမ်းသည်
