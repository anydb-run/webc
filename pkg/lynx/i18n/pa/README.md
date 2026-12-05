# @webc.site/lynx

React-ਹੋਰ [Lynx](https://lynxjs.org/) ਦਾ ਅਧਿਕਾਰਿਤ Element PAPI ਐਨਕੈਪਸੂਲੇਸ਼ਨ ਅਤੇ ਡੁਅਲ-ਥ੍ਰੈੱਡ ਮਲਟੀ-ਲਿੰਗੁਅਲ ਬ੍ਰਿੱਜ ਲਾਇਬ੍ਰੇਰੀ।

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) ਦੇ ਸਿਗਨੇਚਰ ਨਾਲ ਸੁਚਰਿਅਤ ਨੋਡ ਪ੍ਰਿਮਿਟਿਵ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਇੱਕੋ ਕੰਪੋਨੈਂਟ ਕੋਡ ਨੂੰ ਕੋਈ ਫਰੇਮਵਰਕ ਰਨਟਾਈਮ ਲੇਅਰ ਬਿਨਾਂ ਸਿੱਧਾ `main.lynx.bundle` ਵਿੱਚ ਕੰਪਾਈਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

## ਵਰਤੋਂ

ਡੈਮੋ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) ਤੋਂ ਲਿਆ ਗਿਆ ਹੈ:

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

// ਕ੍ਰਾਸ-ਪਲੇਟਫਾਰਮ ਕਾਊਂਟਰ ਵਿਊ ਨੂੰ Lynx ਪੇਜ ਦੇ ਰੂਟ ਨੋਡ 'ਤੇ ਮਾਊਂਟ ਕਰੋ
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

ਮੁੱਖ ਥ੍ਰੈੱਡ ਅਤੇ ਬੈਕਗ੍ਰਾਊਂਡ ਥ੍ਰੈੱਡ ਸ਼ੁਰੂ ਹੋਣ 'ਤੇ ਕ੍ਰਮਵਾਰ `mtsI18nBind`, `btsI18nBind` ਅਤੇ `eventDispatch` ਨੂੰ ਜੋੜ ਕੇ ਰੈਂਡਰਿੰਗ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਡਾਟਾ ਫੈਚ ਕਰਨਾ ਪੂਰਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ:

```js
globalThis.__webcEvent = eventDispatch
```

## ਇੰਟਰਫੇਸ

### ਨੋਡ ਅਤੇ ਇਵੈਂਟ ਪ੍ਰਿਮਿਟਿਵ

ਡਿਫਾਲਟ ਐਂਟਰੀ ਪੁਆਇਂਟ Web ਟਰਮੀਨਲ ਦੇ ਸਿਗਨੇਚਰ ਨਾਲ ਸੁਚਰਿਅਤ ਪ੍ਰਿਮਿਟਿਵਾਂ ਦਾ ਸਮੂਹ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ:

- ਨੋਡ ਤਿਆਰ ਕਰਨਾ: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` ਵੱਲ ਮੈਪ ਹੁੰਦੇ ਹਨ), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ਅਤੇ `$root()`
- ਨੋਡ ਅੱਪਡੇਟ ਕਰਨਾ: `$txt(el, text)` (ਅੰਦਰੂਨੀ ਤੌਰ 'ਤੇ `WeakMap` ਰਾਹੀਂ `__CreateText` ਅਤੇ `__CreateRawText` ਦਾ ਪ੍ਰਬੰਧਨ ਕਰਦਾ ਹੈ ਅਤੇ ਮਾਈਕ੍ਰੋਟਾਸਕ ਰਿਫ੍ਰੈਸ਼ ਵਿੱਚ ਮਿਲਾ ਕੇ ਦਿੰਦਾ ਹੈ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ਇਵੈਂਟ ਤੰਤਰ: `$on(el, evt, fn)` ਟੋਕਨ ਅਤੇ ਕਾਲਬੈਕ ਸੰਗ੍ਰਹਿ ਦੇ ਆਧਾਰ 'ਤੇ `__AddEvent` ਨੂੰ ਮਲਟੀਪਲੈਕਸ ਕਰਦਾ ਹੈ (`click` ਨੂੰ `tap` ਵਿੱਚ ਮੈਪ ਕਰਦਾ ਹੈ); `eventDispatch(token, evt_data)` ਗਲੋਬਲ ਐਂਟਰੀ ਰਾਹੀਂ ਪਹਿਲਾਂ ਰਜਿਸਟਰ ਕੀਤੇ ਕਾਲਬੈਕਾਂ ਨੂੰ ਫਾਰਵਰਡ ਕਰਕੇ ਟ੍ਰਿਗਰ ਕਰਦਾ ਹੈ
- ਪਲੇਸਹੋਲਡਰ ਅਨੁਕੂਲਤਾ: `$esc()` ਇੱਕ ਨੌਕ-ਆਪਰੇਸ਼ਨ ਅਨਬਾਈਂਡ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਬਿਜ਼ਨਸ ਕੋਡ ਬਿਨਾਂ ਸ਼ਰਤ ਇਸਨੂੰ ਕਾਲ ਕਰ ਸਕਦਾ ਹੈ

### ਪੇਜ ਲਾਈਫਸਾਈਕਲ ਅਤੇ ਰਿਫ੍ਰੈਸ਼

`@webc.site/lynx/page.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `pageInit(page)`: ਪੇਜ ਦੇ ਰੂਟ ਨੋਡ `PAGE` ਅਤੇ `__GetElementUniqueID` ਆਈਡੈਂਟੀਫਾਇਰ ਦਾ ਰਿਕਾਰਡ ਰੱਖਦਾ ਹੈ
- `renderFlagSet(flag)`: ਇਹ ਨਿਸ਼ਾਨ ਲਗਾਉਂਦਾ ਹੈ ਕਿ ਕੀ ਪਹਿਲੇ ਫ੍ਰੇਮ ਦੇ ਸਿੰਕ ਰੈਂਡਰਿੰਗ ਪੜਾਅ ਵਿੱਚ ਹੈ; ਇਸ ਦੌਰਾਨ ਵਾਧੂ ਮਾਈਕ੍ਰੋਟਾਸਕ ਰਿਫ੍ਰੈਸ਼ ਨੂੰ ਕਤਾਰ ਵਿੱਚ ਨਹੀਂ ਰੱਖਿਆ ਜਾਂਦਾ
- `flushSchedule()` / `flushNow()`: ਮਾਈਕ੍ਰੋਟਾਸਕ ਰਾਹੀਂ DOM ਪ੍ਰਿਮਿਟਿਵਾਂ ਦੇ ਕਈ ਬਦਲਾਵਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਇੱਕੋ ਵਾਰ `__FlushElementTree` ਕਾਲ ਕਰਦੇ ਹਨ

### ਡੁਅਲ-ਥ੍ਰੈੱਡ ਭਾਸ਼ਾ-ਪੈਕ ਬ੍ਰਿੱਜ

`@webc.site/lynx/bridge.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ (ਕੌਂਸਟੈਂਟ ਨਾਮ `MSG_I18N_LOAD` ਅਤੇ `MSG_I18N_DATA` `const.js` ਵਿੱਚ ਪਰਿਭਾਸ਼ਿਤ ਹਨ):

- `mtsI18nBind(onMessage, i18nApply)`: ਮੁੱਖ ਥ੍ਰੈੱਡ 'ਤੇ `webc:i18n:data` ਦੀ ਨਿਗਰਾਨੀ ਕਰਦਾ ਹੈ; ਭਾਸ਼ਾ-ਪੈਕ ਪ੍ਰਾਪਤ ਹੋਣ 'ਤੇ ਇਸਨੂੰ ਰਨਟਾਈਮ ਕੈਸ਼ ਵਿੱਚ ਲਿਖਦਾ ਹੈ ਅਤੇ ਪੇਜ ਰਿਫ੍ਰੈਸ਼ ਟ੍ਰਿਗਰ ਕਰਦਾ ਹੈ
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ਬੈਕਗ੍ਰਾਊਂਡ ਥ੍ਰੈੱਡ 'ਤੇ `webc:i18n:load` ਦੀ ਨਿਗਰਾਨੀ ਕਰਦਾ ਹੈ, `lang_map` ਅਨੁਸਾਰ ਸੰਬੰਧਿਤ ਭਾਸ਼ਾ ਦਾ ਕੰਪੈਕਟ JSON ਪੈਕ ਫੈਚ ਕਰਦਾ ਹੈ ਅਤੇ ਮੁੱਖ ਥ੍ਰੈੱਡ ਨੂੰ ਵਾਪਸ ਭੇਜਦਾ ਹੈ

### clipWrite

`@webc.site/lynx/clip.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ਰਾਹੀਂ ਹੋਸਟ ਦੇ ਕਲਿੱਪਬੋਰਡ ਵਿੱਚ ਸਮੱਗਰੀ ਲਿਖੋ।

### scrollBind

`@webc.site/lynx/scroll.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` ਦੀ ਸਕ੍ਰੋਲ ਦਿਸ਼ਾ ਸੈੱਟ ਕਰਦਾ ਹੈ ਅਤੇ ਸਿਸਟਮ ਸਕ੍ਰੋਲਬਾਰ ਨੂੰ ਲੁਕਾਉਂਦਾ ਹੈ; `scroll` ਅਤੇ `contentsizechanged` ਇਵੈਂਟਾਂ ਦੀ ਨਿਗਰਾਨੀ ਕਰਕੇ ਸਲਾਈਡਰ ਦੀ ਸਥਿਤੀ ਅਤੇ ਪਾਰਦਰਸ਼ਿਤਾ ਨੂੰ ਸਿੰਕ ਕਰਦਾ ਹੈ, ਅਤੇ `[sync, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ।
