# @webc.site/lynx

ری ایکٹ کے بغیر [Lynx](https://lynxjs.org/) کے زیریں سطح کے Element PAPI ریپر اور دو تھریڈ ملٹی لینگویج برج لائبریری۔

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) کے دستخط سے ہم آہنگ نوڈ پرائمیٹوز فراہم کرتا ہے، تاکہ ایک ہی کمپوننٹ کوڈ فریم ورک رن ٹائم لیئر کے بغیر براہ راست `main.lynx.bundle` میں کمپائل ہو سکے۔

## استعمال

ڈیمو [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) سے ہے:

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

// کراس پلیٹ فارم کاؤنٹر ویو کو Lynx صفحے کے روٹ نوڈ پر ماؤنٹ کریں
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

مین تھریڈ اور بیک گراؤنڈ تھریڈ کے آغاز پر بالترتیب `mtsI18nBind`، `btsI18nBind` اور `eventDispatch` کو منسلک کر کے رینڈرنگ اور ضرورت کے مطابق لوڈنگ مکمل کی جا سکتی ہے:

```js
globalThis.__webcEvent = eventDispatch
```

## انٹرفیس

### نوڈ اور ایونٹ پرائمیٹوز

ڈیفالٹ انٹری ویب سائیڈ کے دستخط سے ہم آہنگ پرائمیٹوز کا مجموعہ ایکسپورٹ کرتی ہے:

- نوڈ بنانا: `$new`، `$div`، `$b`، `$span`، `$a` (میپنگ بہ `__CreateView` / `__CreateText` / `__CreateElement`)؛ `$img` (`__CreateImage`)، `$scroll` (`__CreateScrollView`) اور `$root()`
- نوڈ اپ ڈیٹ: `$txt(el, text)` (اندرونی طور پر `WeakMap` کے ذریعے `__CreateText` اور `__CreateRawText` کو برقرار رکھتا ہے اور مائیکرو ٹاسک ریفریش میں ضم کرتا ہے)؛ `$cls`، `$attr`، `$style`، `$add`، `$ins`، `$rm`
- ایونٹ میکانزم: `$on(el, evt, fn)` ٹوکن اور کال بیک مجموعہ کی بنیاد پر `__AddEvent` کو ملٹی پلیکس کرتا ہے (`click` کو `tap` میں میپ کرتا ہے)؛ `eventDispatch(token, evt_data)` گلوبل انٹری کے ذریعے رجسٹرڈ کال بیکس کو ٹرگر کرنے کے لیے فارورڈ کرتا ہے
- پلیس ہولڈر مطابقت: `$esc()` نو آپریشن ان بائنڈنگ فنکشن واپس کرتا ہے، تاکہ بزنس بلا شرط کال کر سکے

### صفحہ لائف سائیکل اور ریفریش

`@webc.site/lynx/page.js` سے درآمد کریں:

- `pageInit(page)`: صفحہ کے روٹ نوڈ `PAGE` اور `__GetElementUniqueID` شناخت کنندہ کو ریکارڈ کرتا ہے
- `renderFlagSet(flag)`: نشان لگاتا ہے کہ آیا پہلے فریم کی ہم وقت رینڈرنگ مرحلے میں ہے یا نہیں، اس دوران اضافی مائیکرو ٹاسک ریفریش قطار میں نہیں لگاتا
- `flushSchedule()` / `flushNow()`: مائیکرو ٹاسک کے ذریعے متعدد DOM پرائمیٹو تبدیلیوں کو ضم کرتا ہے، اور یکجا طور پر `__FlushElementTree` کو کال کرتا ہے

### دو تھریڈ لینگویج پیک برجنگ

`@webc.site/lynx/bridge.js` سے درآمد کریں (کانسٹنٹ نام `MSG_I18N_LOAD`، `MSG_I18N_DATA` `const.js` میں متعین ہیں):

- `mtsI18nBind(onMessage, i18nApply)`: مین تھریڈ میں `webc:i18n:data` کی نگرانی کرتا ہے، لینگویج پیک وصول ہونے کے بعد رن ٹائم کیش میں لکھتا ہے اور صفحہ ریفریش کو ٹرگر کرتا ہے
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: بیک گراؤنڈ تھریڈ میں `webc:i18n:load` کی نگرانی کرتا ہے، `lang_map` کے مطابق متعلقہ زبان کا کمپیکٹ JSON پیک درخواست کرتا ہے اور مین تھریڈ کو واپس بھیجتا ہے

### clipWrite

`@webc.site/lynx/clip.js` سے درآمد کریں، `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` کے ذریعے ہوسٹ میں کلپ بورڈ مواد لکھیں۔

### scrollBind

`@webc.site/lynx/scroll.js` سے درآمد کریں:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` کی اسکرول سمت سیٹ کرتا ہے اور سسٹم اسکرول بار چھپاتا ہے، `scroll` اور `contentsizechanged` ایونٹس کی نگرانی کر کے سلائیڈر کی پوزیشن اور شفافیت کو ہم آہنگ کرتا ہے، اور `[sync, unmount]` واپس کرتا ہے۔
