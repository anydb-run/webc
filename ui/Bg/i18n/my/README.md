# ဆက်စပ်မပေမိသော ပိုးမျှင်အလွင့်ကင်ဗာနောက်ခံ

စာမျက်နှာတစ်ခုလုံးတွင် တစ်သမတ်တည်းဖြစ်သော အဖြူရောင်အနည်းငယ် ပိုးမျှင်အလွင့်နောက်ခံနှင့် အခြေခံစာသားဖွဲ့စည်းပုံပြန်လည်သတ်မှတ်မှုကို ပံ့ပိုးပေးပြီး `.Bg` မှတစ်ဆင့် သီးခြားကင်ဗာအိမ်ရာများတွင် ပြန်လည်အသုံးပြုနိုင်သည်။

## အသုံးပြုပုံနမူနာ

```js
const canvas = $div('Bg')
```

## စတိုင်လ်ရှင်းလင်းချက်

- `@layer base` တွင် `html, :host` အတွက် global sans-serif variable font `t`၊ smooth scrolling နှင့် font hinting တို့ကို တစ်သမတ်တည်း သတ်မှတ်ပြီး component များ၏ local specificity ကို ဖုံးအုပ်သွားစေရန် ရှောင်ကြဉ်ပါ
- `html, body` အတွက် fixed viewport background `svg/bg.svg` နှင့် primary ink color `var(--c-ink, #111)` ကို အလိုအလျောက် သတ်မှတ်ပါ
- `code, kbd, samp, pre` နှင့် `.Mono` utility class (`.Mono > input` / `.Mono > textarea` အပါအဝင်) အတွက် monospace font `c` ကို တစ်သမတ်တည်း configure ပြီး form control များအတွက် `font-family: inherit` ကို enable ပါ
- စတိုင်လ်အမျိုးအစား `.Bg` ကို ဒေသအလိုက် ဘလောက်များ၏ နောက်ခံဖြည့်စွက်မှုအတွက် တိုက်ရိုက်အသုံးပြုနိုင်သည်
