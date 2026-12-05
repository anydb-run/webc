# @webc.site/lynx

React မပါဝင်သော [Lynx](https://lynxjs.org/) အောက်ဆုံးအဆင့် Element PAPI wrapper နှင့် ဒွိ-ထရပ် များစွာဘာသာ ဗြိစ္စ ကုဒ်လိုင်း။

`[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)` နှင့် signature တူညီသော node primitive များကို ပေးစွဲပြီး၊ component code တစ်ခုတည်းကို framework runtime layer မလိုဘဲ တိုက်ရိုက် `main.lynx.bundle` အဖြစ် compile လုပ်နိုင်သည်။

## အသုံးပြုနည်း

နမူနာသည် [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) တွင် ပြသထားသည် -

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Cross-platform counter view ကို Lynx page root node တွင် mount လုပ်ခြင်း
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Main thread နှင့် background thread စတင်သောအခါ `mtsI18nBind`၊ `btsI18nBind` နှင့် `eventDispatch` များကို အသီးသီး ချိတ်ဆက်ပြီး render နှင့် on-demand fetch များကို ပြီးစေသည် -

```js
globalThis.__webcEvent = eventDispatch
```

## API

### Node နှင့် Event Primitive များ

Default entry မှ Web ဘက် signature နှင့် တူညီသော primitive set ကို export လုပ်သည် -

- Node ဖန်တီးခြင်း - ` $new`၊ `$div`၊ `$b`၊ `$span`၊ `$a` (`__CreateView` / `__CreateText` / `__CreateElement` သို့ map)၊ `$img` (`__CreateImage`)၊ `$scroll` (`__CreateScrollView`) နှင့် `$root()`
- Node update - `$txt(el, text)` (အတွင်းဘက်တွင် `WeakMap` ဖြင့် `__CreateText` နှင့် `__CreateRawText` ကို manage လုပ်ပြီး microtask refresh တွင် ပေါင်းစပ်)၊ `$cls`၊ `$attr`၊ `$style`၊ `$add`၊ `$ins`၊ `$rm`
- Event mechanism - `$on(el, evt, fn)` သည် token နှင့် callback set အပေါ်မူတည်၍ `__AddEvent` ကို multiplex လုပ်သည် (`click` ကို `tap` အဖြစ် map)။ `eventDispatch(token, evt_data)` သည် global entry မှ forward လုပ်ပြီး register လုပ်ထားသော callback များကို trigger လုပ်သည်
- Placeholder အဆင်ပြေမှု - `$esc()` သည် no-op unbind function ပြန်ထုတ်ပြီး၊ business မှ unconditional ဖြင့် invoke လုပ်နိုင်စေရန် ဖြစ်သည်

### Page Lifecycle နှင့် Refresh

`@webc.site/lynx/page.js` မှ import လုပ်သည် -

- `pageInit(page)` - Page root node `PAGE` နှင့် `__GetElementUniqueID` identifier ကို မှတ်တမ်းတင်
- `renderFlagSet(flag)` - ပထမဆုံး frame sync render phase တွင်ရှိမဟုတ်ကို သင်္ကေတတင်။ ဤကာလအတွင်း extra microtask refresh မ queue လုပ်
- `flushSchedule()` / `flushNow()` - microtask ဖြင့် DOM primitive changes များကို ပေါင်းစပ်ပြီး `__FlushElementTree` ကို တစ်ပြိုင်နက် invoke လုပ်

### ဒွိ-ထရပ် ဘာသာစကား Package ဗြိစ္စ

`@webc.site/lynx/bridge.js` မှ import လုပ်သည် (constant များ `MSG_I18N_LOAD`၊ `MSG_I18N_DATA` သည် `const.js` တွင် define လုပ်ထား) -

- `mtsI18nBind(onMessage, i18nApply)` - Main thread တွင် `webc:i18n:data` ကို listen လုပ်ပြီး၊ language pack လက်ခံရရှိပါက runtime cache တွင် write လုပ်ကာ page refresh ကို trigger လုပ်
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)` - Background thread တွင် `webc:i18n:load` ကို listen လုပ်ပြီး၊ `lang_map` အတိုင်း သက်ဆိုင်ရာ ဘာသာစကား၏ compact JSON package ကို request လုပ်ကာ main thread သို့ ပြန်ပို့

### clipWrite

`@webc.site/lynx/clip.js` မှ import လုပ်ပြီး၊ `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` မှတစ်ဆင့် host သို့ clipboard content ကို write လုပ်သည်။

### scrollBind

`@webc.site/lynx/scroll.js` မှ import လုပ်သည် -

- `scrollBind(root, view, _inner, bar, si, is_h = false)` - `scroll-view` ၏ scroll direction ကို သတ်မှတ်ပြီး system scrollbar ကို ပြန်ပုန်၊ `scroll` နှင့် `contentsizechanged` event များကို listen လုပ်၍ slider position နှင့် opacity ကို sync လုပ်၊ `[sync, unmount]` ပြန်ထုတ်သည်။
