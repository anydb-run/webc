# @webc.site/lynx

پێچانەوەی Element PAPIی ئاستی خوارەوەی [Lynx](https://lynxjs.org/) بەبێ React و کتێبخانەی پردی فرەزمانی دوو-تەوەر.

پریمیتیڤەکانی نۆد پێشکەش دەکات کە واژوویان لەگەڵ [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) یەکدەگرێتەوە، بۆ ئەوەی هەمان کۆدی کۆمپۆنەنت بەبێ چینی ڕانتایمی چوارچێوە ڕاستەوخۆ بۆ `main.lynx.bundle` کۆمپایل بکرێت.

## بەکارهێنان

نیشاندان لە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) وەرگیراوە:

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

// بینینی ژمێرەری بەسەرپلاتفۆرمەکە دابمەزرێنە لە نۆدی ڕەگی لاپەڕەی Lynx.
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

لە کاتی دەستپێکردنی تەوەری سەرەکی و تەوەری پاشبنەدا، دەتوانرێت `mtsI18nBind`، `btsI18nBind` و `eventDispatch` بە جیاوازی ببەسترێنەوە بۆ تەواوکردنی ڕەندەرکردن و هێنانی بەپێی پێویست:

```js
globalThis.__webcEvent = eventDispatch
```

## ڕووکار

### پریمیتیڤەکانی نۆد و ڕووداو

دەروازەی بنەڕەتی کۆمەڵەی پریمیتیڤەکان هەناردە دەکات کە واژوویان لەگەڵ لای Web یەکدەگرێتەوە:

- دروستکردنی نۆد: `$new`، `$div`، `$b`، `$span`، `$a` (نەخشێنراو بۆ `__CreateView` / `__CreateText` / `__CreateElement`)، `$img` (`__CreateImage`)، `$scroll` (`__CreateScrollView`) و `$root()`
- نوێکردنەوەی نۆد: `$txt(el, text)` (لە ناوەوە بەپێی `WeakMap` پارێزگاری لە `__CreateText` و `__CreateRawText` دەکات و تێکەڵی نوێکردنەوەی مایکرۆتاسک دەبێت)، `$cls`، `$attr`، `$style`، `$add`، `$ins`، `$rm`
- میکانیزمی ڕووداو: `$on(el, evt, fn)` لەسەر بنەمای تۆکن و کۆمەڵەی کۆڵباک، `__AddEvent` بە فرەڕێگەیی بەکاردەهێنێت (لە `click` بۆ `tap` دەنەخشێنێت)؛ `eventDispatch(token, evt_data)` لە دەروازەی گشتییەوە ڕەوانە دەکرێت و کۆڵباکە تۆمارکراوەکان کاردەخات
- گونجاوی شوێن-گر: `$esc()` فەنکشنی لابردنەوەی بێ-کردار دەگەڕێنێتەوە، بۆ ئەوەی بزنس بەبێ مەرج بانگی بکات

### چرخەی ژیانی لاپەڕە و نوێکردنەوە

لە `@webc.site/lynx/page.js` هاوردە بکە:

- `pageInit(page)`: نۆدی ڕەگی لاپەڕە `PAGE` و ناسنامەی `__GetElementUniqueID` تۆمار دەکات
- `renderFlagSet(flag)`: نیشان دەدات کە ئایا لە قۆناغی ڕەندەرکردنی هاوکاتی فرەیمی یەکەمدایە؛ لەو ماوەیەدا نوێکردنەوەی مایکرۆتاسک بە زیادە لە ڕیز ناگیرێت
- `flushSchedule()` / `flushNow()`: بە مایکرۆتاسک چەندین گۆڕانکاری پریمیتیڤی DOM تێکەڵ دەکات و بە یەکگرتوویی `__FlushElementTree` بانگ دەکات

### پردی پاکێتی زمان لە نێوان دوو تەوەر

لە `@webc.site/lynx/bridge.js` هاوردە بکە (ناوەکانی نەگۆڕ `MSG_I18N_LOAD`، `MSG_I18N_DATA` لە `const.js` پێناسە کراوە):

- `mtsI18nBind(onMessage, i18nApply)`: لە تەوەری سەرەکی گوێ بۆ `webc:i18n:data` دەگرێت؛ دوای وەرگرتنی پاکێتی زمان دەینووسێتە ناو کاشی ڕانتایم و نوێکردنەوەی لاپەڕە کاردەخات
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: لە تەوەری پاشبنە گوێ بۆ `webc:i18n:load` دەگرێت، بەپێی `lang_map` داواکاری پاکێتی JSONی چڕی زمانی بەرامبەر دەکات و دەیگوازێتەوە بۆ تەوەری سەرەکی

### clipWrite

لە `@webc.site/lynx/clip.js` هاوردە بکە؛ لە ڕێگەی `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ناوەڕۆکی کلێپبۆرد بۆ خانەخوێ بنووسە.

### scrollBind

لە `@webc.site/lynx/scroll.js` هاوردە بکە:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: ئاراستەی خلیسکاندن بۆ `scroll-view` دادەنێت و شریتی خلیسکاندنی سیستەم دەشارێتەوە، گوێ بۆ ڕووداوەکانی `scroll` و `contentsizechanged` دەگرێت بۆ هاوکاتکردنی شوێنی خلیسکەرەوە و شەفافییەت، و `[sync, unmount]` دەگەڕێنێتەوە.
