# အလွန်ရိုးရှင်းသော မူလ Web DOM primitives လိုင်းဘရိုင်း

တတိယပါတီမှ မှီခိုမှုမရှိဘဲ ဘရောက်ဇာ၏ မူလ DOM လုပ်ဆောင်မှုများ၊ အဖြစ်အပျက်ချိတ်ဆက်မှုများနှင့် idempotent သန့်စင်မှုကိရိယာအစုဖြစ်ပြီး လက်ဖြင့်ရေးသားရသော boilerplate code များကို အစားထိုးနိုင်သကဲ့သို့ headless DOM စမ်းသပ်မှုများနှင့်လည်း ကိုက်ညီသည်။

## အသုံးပြုပုံနမူနာ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'အတည်ပြု')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ပြင်ပထုတ်ပေးသည့် အင်တာဖေ့စ်များ

- နုဒ်ဖန်တီးခြင်း：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（အလိုအလျောက် `type="button"` သတ်မှတ်ပေးသည်）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- နုဒ်ဖတ်ရေးခြင်း：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ပင်ပုံစံ လုပ်ဆောင်မှုများ：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- အဖြစ်အပျက်နှင့် သန့်စင်မှု：`$on(el, evt, fn, opt)`（`tap -> click` mapping နှင့် passive scroll listener ကို ပံ့ပိုးသည်）、`$hub(target, evt, fn)`（`WeakMap + Set` အခြေခံ၍ target-based event အလိုက် native listener တစ်ခုတည်းကို မျှဝေပြီး ref count သုညသို့ ရောက်သောအခါ အလိုအလျောက် unbind လုပ်သည်）、`$esc(fn)`、`un = $un(un_li, onDone)`
