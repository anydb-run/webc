# @webc.site/lynx

React ಇಲ್ಲದ [Lynx](https://lynxjs.org/) ಅಡಿಪಾಯದ Element PAPI ಪೊದೆ ಮತ್ತು ದ್ವಿ-ಥ್ರೆಡ್ ಬಹು-ಭಾಷಾ ಬ್ರಿಡ್ಜ್ ಲೈಬ್ರರಿ.

`[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)` ಗೆ ಸಮಾನ ಸಹಿಳ್ಳುಳ್ಳ ನೋಡ್ ಪ್ರಿಮಿಟಿವ್‌ಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ; ಇದರಿಂದ ಅದೇ ಕಂಪೋನೆಂಟ್ ಕೋಡ್ ಅನ್ನು ಫ್ರೇಮ್‌ವರ್ಕ್ ರನ್‌ಟೈಮ್ ಅಗತ್ಯವಿಲ್ಲದೆ ನೇರವಾಗಿ `main.lynx.bundle` ಆಗಿ ಕಂಪೈಲ್ ಮಾಡಬಹುದು.

## ಬಳಕೆ

ಪ್ರದರ್ಶನವು [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) ನಿಂದ ಬಂದಿದೆ:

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

// ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಕೌಂಟರ್ ವ್ಯೂವನ್ನು Lynx ಪುಟದ ರೂಟ್ ನೋಡ್‌ಗೆ ಮೌಂಟ್ ಮಾಡಿ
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

ಮುಖ್ಯ ಥ್ರೆಡ್ ಮತ್ತು ಹಿಂಬದಿ ಥ್ರೆಡ್ ಆರಂಭವಾದಾಗ, `mtsI18nBind`, `btsI18nBind` ಮತ್ತು `eventDispatch` ಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸಂಯೋಜಿಸಿ ರೆಂಡರಿಂಗ್ ಹಾಗೂ ಅಗತ್ಯಾನುಸಾರ ಫೆಚ್ ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಬಹುದು:

```js
globalThis.__webcEvent = eventDispatch
```

## ಇಂಟರ್‌ಫೇಸ್

### ನೋಡ್ ಮತ್ತು ಇವೆಂಟ್ ಪ್ರಿಮಿಟಿವ್‌ಗಳು

ಡೀಫಾಲ್ಟ್ ಎಂಟ್ರಿ ಪಾಯಿಂಟ್‌ನಿಂದ Web ಪಾರ್ಷದ ಸಹಿಗೆ ಸಮಾನ ಪ್ರಿಮಿಟಿವ್ ಸಮೂಹವನ್ನು ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಲಾಗುತ್ತದೆ:

- ನೋಡ್ ಸೃಷ್ಟಿ: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` ಗೆ ಮ್ಯಾಪ್), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ಮತ್ತು `$root()`
- ನೋಡ್ ಅಪ್‌ಡೇಟ್: `$txt(el, text)` (ಆಂತರಿಕವಾಗಿ `WeakMap` ಬಳಸಿ `__CreateText` ಮತ್ತು `__CreateRawText` ಅನ್ನು ನಿರ್ವಹಿಸಿ, ಮೈಕ್ರೋಟಾಸ್ಕ್ ರಿಫ್ರೆಶ್‌ಗೆ ಸೇರಿಸುತ್ತದೆ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ಇವೆಂಟ್ ಯಂತ್ರಾಂಗ: `$on(el, evt, fn)` ಟೋಕನ್ ಮತ್ತು ಕಾಲ್‌ಬ್ಯಾಕ್ ಸಂಗ್ರಹದ ಆಧಾರದ ಮೇಲೆ `__AddEvent` ಅನ್ನು ಮಲ್ಟಿಪ್ಲೆಕ್ಸ್ ಮಾಡುತ್ತದೆ (`click` ಅನ್ನು `tap` ಗೆ ಮ್ಯಾಪ್ ಮಾಡುತ್ತದೆ); `eventDispatch(token, evt_data)` ಜನರಲ್ ಎಂಟ್ರಿ ಪಾಯಿಂಟ್‌ನಿಂದ ನೋಂದಾಯಿತ ಕಾಲ್‌ಬ್ಯಾಕ್‌ಗಳನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಿ ಟ್ರಿಗರ್ ಮಾಡುತ್ತದೆ
- ಸ್ಥಳಪಾಲಕ ಹೊಂದಾಣಿಕೆ: `$esc()` ಖಾಲಿ ಕಾರ್ಯದ ಅನ್‌ಬೈಂಡ್ ಫಂಕ್ಷನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ; ಇದರಿಂದ ವ್ಯವಹಾರ ಕೋಡ್ ಯಾವುದೇ ಷರತ್ತುಗಳಿಲ್ಲದೆ ಕರೆಯಬಹುದು

### ಪುಟದ ಜೀವನಚಕ್ರ ಮತ್ತು ರಿಫ್ರೆಶ್

`@webc.site/lynx/page.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `pageInit(page)`: ಪುಟದ ರೂಟ್ ನೋಡ್ `PAGE` ಮತ್ತು `__GetElementUniqueID` ಗುರುತನ್ನು ದಾಖಲಿಸುತ್ತದೆ
- `renderFlagSet(flag)`: ಮೊದಲ ಫ್ರೇಮ್ ಸಿಂಕ್ರೋನಸ್ ರೆಂಡರಿಂಗ್ ಹಂತದಲ್ಲಿದೆಯೇ ಎಂಬುದನ್ನು ಗುರುತಿಸುತ್ತದೆ; ಈ ಅವಧಿಯಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಮೈಕ್ರೋಟಾಸ್ಕ್ ರಿಫ್ರೆಶ್‌ಗಳನ್ನು ಸರದಿಗೆ ಸೇರಿಸುವುದಿಲ್ಲ
- `flushSchedule()` / `flushNow()`: ಮೈಕ್ರೋಟಾಸ್ಕ್ ಮೂಲಕ ಹಲವು DOM ಪ್ರಿಮಿಟಿವ್ ಬದಲಾವಣೆಗಳನ್ನು ಸಂಯೋಜಿಸಿ, ಏಕೀಕೃತವಾಗಿ `__FlushElementTree` ಅನ್ನು ಕರೆಯುತ್ತದೆ

### ದ್ವಿ-ಥ್ರೆಡ್ ಭಾಷಾ ಪ್ಯಾಕೇಜ್ ಬ್ರಿಡ್ಜ್

`@webc.site/lynx/bridge.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ (`MSG_I18N_LOAD`, `MSG_I18N_DATA` ಸ್ಥಿರಾಂಕಗಳು `const.js` ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿವೆ):

- `mtsI18nBind(onMessage, i18nApply)`: ಮುಖ್ಯ ಥ್ರೆಡ್‌ನಲ್ಲಿ `webc:i18n:data` ಅನ್ನು ಲಿಸನ್ ಮಾಡುತ್ತದೆ; ಭಾಷಾ ಪ್ಯಾಕೇಜ್ ಪಡೆದ ನಂತರ ಅದನ್ನು ರನ್‌ಟೈಮ್ ಕ್ಯಾಶ್‌ಗೆ ಬರೆದು ಪುಟ ರಿಫ್ರೆಶ್ ಅನ್ನು ಟ್ರಿಗರ್ ಮಾಡುತ್ತದೆ
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ಹಿಂಬದಿ ಥ್ರೆಡ್‌ನಲ್ಲಿ `webc:i18n:load` ಅನ್ನು ಲಿಸನ್ ಮಾಡುತ್ತದೆ, `lang_map` ಪ್ರಕಾರ ಸಂಬಂಧಿತ ಭಾಷೆಯ ಸಂಕುಚಿತ JSON ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಕೋರಿ ಮುಖ್ಯ ಥ್ರೆಡ್‌ಗೆ ಹಿಂತಿರುಗಿಸುತ್ತದೆ

### clipWrite

`@webc.site/lynx/clip.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ಮೂಲಕ ಹೋಸ್ಟ್‌ಗೆ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ವಿಷಯವನ್ನು ಬರೆಯುತ್ತದೆ.

### scrollBind

`@webc.site/lynx/scroll.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` ನ ಸ್ಕ್ರೋಲ್ ದಿಕ್ಕನ್ನು ಸೆಟ್ ಮಾಡಿ ಸಿಸ್ಟಮ್ ಸ್ಕ್ರೋಲ್‌ಬಾರ್ ಅನ್ನು ಮರೆಮಾಚುತ್ತದೆ, `scroll` ಮತ್ತು `contentsizechanged` ಇವೆಂಟ್‌ಗಳನ್ನು ಲಿಸನ್ ಮಾಡಿ ಸ್ಲೈಡರ್ ಸ್ಥಾನ ಮತ್ತು ಪಾರದರ್ಶಕತೆಯನ್ನು ಸಿಂಕ್ ಮಾಡುತ್ತದೆ, `[sync, unmount]` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.
