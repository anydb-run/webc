# scan အက္ခရာ scan နှင့် escape

Markdown နှင့် သင်္ချာ formula parser များအတွက် အတူအသုံးပြုသော pure JS utility ဖြစ်သည်။ လိုအပ်သည့်အခါသာ import လုပ်ပြီး parser、style、font များကို မ load ဖော်ပြပါ။

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Index များကို JavaScript string ၏ UTF-16 code unit အရ တွက်ချက်ပြီး `slice` သို့ တိုက်ရိုက် pass လုပ်နိုင်သည်။

- `scanWhile(src, i, match)` သည် `i` မှ စတင်၍ `match(အက္ခရာ code)` ကို မဖြည့်မီသော ပထမဆုံး position ကို ပြန်ပေးသည်။ အဆုံးအထိ scan ပြီးလျှင် string အလျားကို ပြန်ပေးသည်။
- `skipWs(src, i)` သည် space နှင့် tab ကို skip လုပ်သည်။ `runEnd(src, i, cc)` သည် ချိတ်ဆက်ပြီးသော character မှ စတင်၍ ဆက်တိုက်တူညီသော character များ၏ အဆုံး position ကို ပြန်ပေးသည်။
- `pairEnd(src, start, left, right, skip, stop)` သည် ဘယ် bracket အဖွင့်၏ နောက်တစ်နေရာမှ စတင်၍ တွဲဖက်သော ညာ bracket အပိတ်၏ position ကို ပြန်ပေးသည်။ Nesting နှင့် backslash escape ကို ထောက်ပံ့ပြီး ညာ bracket အပိတ် မရှိလျှင် `-1` ကို ပြန်ပေးသည်။ ရွေးချယ်နိုင်သော `skip(src, i, cc)` သည် skip လုပ်ရမည့် နောက်ဆုံး index ကို ပြန်ပေးပြီး `stop(cc)` သည် အပြင်ဆုံး layer တွင် စောစောပိတ်ခွင့်ပြုကာ nesting အတွင်းတွင် ဖြစ်ပေါ်လျှင် `-1` ကို ပြန်ပေးသည်။
- `escHtml(text)` သည် HTML text အတွင်းရှိ special character များကို escape လုပ်သည်။
