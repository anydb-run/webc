# @webc.site/web

ဘရောက်ဇာ၏ မူလ DOM ကို အလွယ်တကူ စီမံနိုင်သည့် အခြေခံပရိုဂရမ်မင်းလ်စ်တွဲဖြစ်ပြီး Virtual DOM နှင့် runtime template ဖတ်ရှုမှုဆိုင်ရာ အကုန်အကျမရှိပါ။

အားလုံး interface များကို [Lynx](https://lynxjs.org/) build mode တွင် [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ဖြင့် သက်ဆိုင်ရာ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) node primitive များအဖြစ် အလိုအလျောက် mapping လုပ်နိုင်သည်။

## အသုံးပြုခြင်း

ပြသချက်သည် [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) မှ ရယူထားသည်：

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ကလစ်နှိပ်ပြီး ကူးယူနိုင်သော လုပ်ဆောင်ချက်ပါသည့် အခြေအနေဘားကို မောင့်တင်ပြီး ဖယ်ရှားရန်ဖန်ရှင်ကို ပြန်လည်ပေးပါ
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## အင်တာဖေ့စ်

### နိုဒ်ဖန်တီးခြင်း

အောက်ပါဖန်ရှင်သည် သက်ဆိုင်ရာ tag element ကို ဖန်တီးပြီး `cls` သည် non-empty ဖြစ်ပါက `className` ကို သတ်မှတ်ပေးသည်။

- `$new(tag, cls)`：မည်သည့် tag အမည်ဖြင့်မဆို element တစ်ခုကို ဖန်တီးသည်
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：သုံးနှုန်းများသော အဓိပ္ပာယ်ပိုင်းဆိုင်ရာ နိုဒ်များကို ဖန်တီးခြင်း
- $scroll(cls)：Scroll ကွန်တိန်နာအစိတ်အပိုင်းကို ဖန်တီးခြင်း
- `$root()`：`document.body` ကို ပြန်ပေးသည်

### နိုဒ်လုပ်ဆောင်မှုများ

- `$txt(el, text)`：`textContent` ကို သတ်မှတ်သည်၊ `null` သို့မဟုတ် `undefined` ပို့သည့်အခါ ချိတ်စာသားကို ဟာသွင်းသည်
- `$cls(el, cls)`：အစိတ်အပိုင်း၏ `className` ကို အစားထိုးသည်
- `$attr(el, key, val)`：ဂုဏ်သတ္တိတန်ဖိုးကို ရေးသားသည်။ `val` သည် `true` ဖြစ်လျှင် ဂုဏ်သတ္တိကို အလွတ်အဖြစ် ရေးသားပြီး `false`၊ `null` သို့မဟုတ် `undefined` ဖြစ်လျှင် ဂုဏ်သတ္တိကို ဖယ်ရှားသည်
- `$style(el, style_obj)`：အတွင်းစတိုင်း စာတန်းကို ထောက်ပံ့သကဲ့သို့ စတိုင်းအရာဝတ္ထုကို တိုက်ရိုက်ပေါင်းစပ်နိုင်သည်
- `$add(parent, ...child_li)`：အောက်ဆုံးတွင် ယာဉ်ကလေးနိုဒ်များကို အစုလိုက်ထည့်သွင်းသည်
- `$ins(parent, child, ref)`：`ref` နိုဒ်၏ ရှေ့တွင် ယာဉ်ကလေးနိုဒ်ကို ထည့်သွင်းသည် (`ref` ကို မဖော်ပြလျှင် အောက်ဆုံးတွင် ထည့်သွင်းသည်)
- `$rm(parent, child)`：မိဘနိုဒ်မှ သတ်မှတ်ထားသော ယာဉ်ကလေးနိုဒ်ကို ဖယ်ရှားသည်

### ဖြစ်ရပ်စောင့်ကြည့်မှု

- `$on(el, evt, fn)`：ဖြစ်ရပ်စောင့်ကြည့်မှုကို ချိတ်ဆက်ပြီး ချေဖျက်ရန်ဖန်ရှင်ကို ပြန်ပေးသည်။ ပလက်ဖောင်းအမျိုးမျိုးတွင် တစ်သမတ်တည်းဖြစ်စေရန် ဖြစ်ရပ်အမည် `tap` ကို ဘရောက်ဇာ၏ `click` အဖြစ် အလိုအလျောက်ပြောင်းလဲသည်
- `$esc(fn)`：`document.body` တွင် `keyup` ဖြစ်ရပ်၏ `Escape` ခလုတ်ကို စောင့်ကြည့်သည်။ လက်ရှိ focus သည် `INPUT` သို့မဟုတ် `TEXTAREA` အတွင်းရှိပါက ဦးစွာ focus ပျောက်မှုကို လုပ်ဆောင်ပြီး မဟုတ်ပါက `fn()` ကို လုပ်ဆောင်ကာ ချေဖျက်ရန်ဖန်ရှင်ကို ပြန်ပေးသည်

### css နှင့် cssLoad

`@webc.site/web/css.js` မှ တင်သွင်းထားပြီး သီးခြားပက်ကေ့ချ်နှင့် အွန်လိုင်း URL မှ တင်သွင်းသော ကော့ပိုနင့်များတွင် စတိုင်းလ်များကို အလိုအလျောက်တပ်ဆင်ကာ ထပ်တလဲလဲမှုကို ဖယ်ရှားရန် အသုံးပြုသည်။

- `css(txt, root = document)`：စာသားအကြောင်းအရာအရ `root` တွင် ထပ်တလဲလဲမှုကို ဖယ်ရှားသည်။ `CSSStyleSheet` နှင့် `adoptedStyleSheets` များဖြင့် အရင်ဆုံး ထည့်သွင်းရန်ကြိုးစားပြီး မထောက်ပံ့ပါက `<style>` နိုဒ်ထဲသို့ အဆင့်ဆင့်ပြောင်း၍ ရေးသားသည်
- `cssLoad(url, doc = document)`：စံဖွဲ့စည်းထားသော URL အရ ထပ်တလဲလဲမှုကို ဖယ်ရှားပြီး `document.head` တွင် `<link rel="stylesheet">` ကို ထည့်သွင်းသည်

### clipWrite

`@webc.site/web/clip.js` မှ တင်သွင်းထားပြီး ဘရောက်ဇာ၏ `navigator.clipboard.writeText(text)` ကို ခေါ်ဆိုကာ စာသားကို ရေးသားသည်။

### scrollBind

`@webc.site/web/scroll.js` မှ တင်သွင်းထားသည်။

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` နှင့် `inner` တို့ပေါ်တွင် ကြည့်ရှုမှုနှင့် ဆွဲရွှေ့မှုဖြင့် လှုပ်ရှားသော ဗာကျူးရော်လ်လင်းဘား `bar` / စလိုက်ကာ `si` တို့ကို ချိတ်ဆက်သည်။ `ResizeObserver` နှင့် မိုက်ခရိုတာစ်များဖြင့် အရွယ်အစားများကို အလိုအလျောက်ညှိပေးပြီး `[sync, unmount]` ထိန်းချုပ်မှုတူရီကို ပြန်ပေးသည်။
