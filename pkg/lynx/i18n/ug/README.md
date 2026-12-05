# @webc.site/lynx

React سىز [Lynx](https://lynxjs.org/) نىڭ ئاستى قاتلامدىكى Element PAPI قاپلىمىسى ۋە قوش تارماقلىق كۆپ تىللىق كۆۋرۈك كۇتۇپخانىسى.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) بىلەن ئىمزا جەھەتتىن ئوخشاش تۈگۈن ئاساسىي ئېلېمېنتلىرىنى تەمىنلەيدۇ؛ شۇ ئارقىلىق ئوخشاش كومپونېنت كودى رامكا يۈرۈش قاتلىمىسىزلا بىۋاسىتە `main.lynx.bundle` غا تېزىتىلىدۇ.

## ئىشلىتىش

كۆرسىتىش [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) دىن ئېلىندى:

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

// كۆپ سۇپا ھېسابلىغۇچ كۆرۈنمىسىنى Lynx بەت يىلتىز تۈگۈنىگە تاقاش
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

ئاساسىي تارماق بىلەن ئارقا تارماق قوزغىلىشىدا، ئايرىم-ئايرىم ھالدا `mtsI18nBind`، `btsI18nBind` ۋە `eventDispatch` نى تۇتاشتۇرۇپ رەندېرلاش ۋە زۆرۈر بولغاندا تارتىۋېلىشنى تاماملىغىلى بولىدۇ:

```js
globalThis.__webcEvent = eventDispatch
```

## ئارايۈز

### تۈگۈن ۋە ۋەقە ئاساسىي ئېلېمېنتلىرى

ئاساسىي كىرىش نۇقتى Web تەرەپ بىلەن ئىمزا جەھەتتىن ئوخشاش ئاساسىي ئېلېمېنت توپلىمىنى چىقىرىدۇ:

- تۈگۈن ياراتىش: `$new`، `$div`، `$b`، `$span`، `$a` (`__CreateView` / `__CreateText` / `__CreateElement` غا ماسلاشتۇرۇلىدۇ)، `$img` (`__CreateImage`)، `$scroll` (`__CreateScrollView`) ۋە `$root()`
- تۈگۈن يېڭىلاش: `$txt(el, text)` (ئىچكىدە `WeakMap` ئارقىلىق `__CreateText` ۋە `__CreateRawText` نى ساقلاپ، مىكروۋەزىپە يېڭىلاشقا بىرلەشتۈرىدۇ)، `$cls`، `$attr`، `$style`، `$add`، `$ins`، `$rm`
- ۋەقە مېخانىزمى: `$on(el, evt, fn)` بەلگە ۋە قايتا چاقىرىش توپلىمى ئاساسىدا `__AddEvent` نى كۆپ يوللۇق ئىشلىتىدۇ (`click` نى `tap` غا ماسلاشتۇرىدۇ)؛ `eventDispatch(token, evt_data)` ئومۇمىي كىرىش نۇقتىسى ئارقىلىق تىزىملىك قايتا چاقىرىشلارنى يوللاپ قوزغايدۇ
- ئورۇن ماسلىشىش: `$esc()` ھەرىكەتسىز ئايرىش فۇنكسىيەسىنى قايتۇرىدۇ، بۇ سودا كودلىرىنىڭ شەرتسىز چاقىرىشىغا قولايلىق

### بەت ھايات دەۋرى ۋە يېڭىلاش

`@webc.site/lynx/page.js` دىن كىرگۈزۈش:

- `pageInit(page)`: بەت يىلتىز تۈگۈنى `PAGE` ۋە `__GetElementUniqueID` بەلگىسىنى خاتىرىلەيدۇ
- `renderFlagSet(flag)`: بىرىنچى كادر سىنخرون رەندېرلاش باسقۇچىدا ئىكەنلىكىنى بەلگىلەيدۇ؛ بۇ مەزگىلدە قوشۇمچە مىكروۋەزىپە يېڭىلاش نۆۋىتى قوشۇلمايدۇ
- `flushSchedule()` / `flushNow()`: مىكروۋەزىپە ئارقىلىق DOM ئاساسىي ئېلېمېنتلىرىدىن كەلگەن كۆپ قېتىملىق ئۆزگىرىشلەرنى بىرلەشتۈرۈپ، بىرلىككە ئىلھى `__FlushElementTree` نى چاقىرىدۇ

### قوش تارماقلىق تىل بوغچىسى كۆۋرۈكى

`@webc.site/lynx/bridge.js` دىن كىرگۈزۈش (تۇراقلىق نام `MSG_I18N_LOAD`، `MSG_I18N_DATA`، `const.js` دە بەلگىلەنگەن):

- `mtsI18nBind(onMessage, i18nApply)`: ئاساسىي تارماقتا `webc:i18n:data` نى كۈزىتىدۇ؛ تىل بوغچىسى قوبۇل قىلىنغاندا يۈرۈش ۋاقتى ساقلىغۇچىغا يېزىپ، بەت يېڭىلاشنى قوزغايدۇ
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ئارقا تارماقتا `webc:i18n:load` نى كۈزىتىدۇ؛ `lang_map` بويىچە مۇناسىۋەتلىك تىلنىڭ قىسىق JSON بوغچىسىنى تەلەپ قىلىپ، ئاساسىي تارماققا قايتۇرىدۇ

### clipWrite

`@webc.site/lynx/clip.js` دىن كىرگۈزۈپ، `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ئارقىلىق قونۇق سىستېمىغا كىرگۈزۈش تاختىسى مەزمۇنىنى يېزىدۇ.

### scrollBind

`@webc.site/lynx/scroll.js` دىن كىرگۈزۈش:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` نىڭ سۈرۈلۈش يۆنىلىشىنى بەلگىلەپ، سىستېما سۈرۈلۈش سىزىقىنى يوشۇرىدۇ؛ `scroll` ۋە `contentsizechanged` ۋەقەلىرىنى كۈزىتىپ، سىيرىلما ئورنى ۋە شەپەرەڭلىكىنى سىنخرونلاشتۇرىدۇ، `[sync, unmount]` قايتۇرىدۇ.
