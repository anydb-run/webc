# @webc.site/lynx

[Lynx](https://lynxjs.org/) ന് React ഇല്ലാതെ അടിസ്ഥാന Element PAPI പൊതിച്ചതും ഡ്യുവൽ-ത്രെഡ് മൾട്ടിലാംഗ്വേജ് ബ്രിഡ്ജ് ലൈബ്രറിയും.

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) സിഗ്നേച്ചറുകളുമായി പൊരുത്തപ്പെടുന്ന നോഡ് പ്രിമിറ്റീവുകൾ നൽകുന്നു, ഒരേ കോംപോണന്റ് കോഡ് ഫ്രെയിംവർക്ക് റൺടൈം ലെയർ ഇല്ലാതെ നേരിട്ട് `main.lynx.bundle` ആയി കമ്പൈൽ ചെയ്യാൻ സഹായിക്കുന്നു.

## ഉപയോഗം

ഡെമോ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) എന്നതിൽ നിന്നുള്ളതാണ്:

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

// ക്രോസ്-പ്ലാറ്റ്‌ഫോം കൗണ്ടർ വ്യൂ Lynx പേജിന്റെ റൂട്ട് നോഡിലേക്ക് മൗണ്ട് ചെയ്യുക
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

മെയിൻ ത്രെഡും ബാക്ക്ഗ്രൗണ്ട് ത്രെഡും ആരംഭിക്കുമ്പോൾ, യഥാക്രമം `mtsI18nBind`, `btsI18nBind`, `eventDispatch` എന്നിവ ബൈൻഡ് ചെയ്ത് റെൻഡറിങ്ങും ആവശ്യാനുസരിച്ചുള്ള ഡാറ്റ വലിച്ചെടുക്കലും പൂർത്തീകരിക്കാം:

```js
globalThis.__webcEvent = eventDispatch
```

## ഇന്റർഫേസ്

### നോഡ്-ഇവന്റ് പ്രിമിറ്റീവുകൾ

ഡിഫോൾട്ട് എൻട്രിപോയിന്റ് Web എൻഡിലെ സിഗ്നേച്ചറുമായി പൊരുത്തപ്പെടുന്ന പ്രിമിറ്റീവ് ശേഖരം എക്സ്പോർട്ട് ചെയ്യുന്നു:

- നോഡ് സൃഷ്ടി: `$new`, `$div`, `$b`, `$span`, `$a` (`__CreateView` / `__CreateText` / `__CreateElement` എന്നിവയിലേക്ക് മാപ്പ് ചെയ്യുന്നു), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`), `$root()`
- നോഡ് അപ്ഡേറ്റ്: `$txt(el, text)` (അകത്ത് `WeakMap` ഉപയോഗിച്ച് `__CreateText`, `__CreateRawText` എന്നിവ നിലനിർത്തി മൈക്രോടാസ്ക് റിഫ്രഷിൽ സംയോജിപ്പിക്കുന്നു), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ഇവന്റ് മെക്കാനിസം: `$on(el, evt, fn)` ടോക്കണും കോൾബാക്ക് ശേഖരവും അടിസ്ഥാനമാക്കി `__AddEvent` മൾട്ടിപ്ലെക്സ് ചെയ്യുന്നു (`click`-നെ `tap` ആയി മാപ്പ് ചെയ്യുന്നു); `eventDispatch(token, evt_data)` ഗ്ലോബൽ എൻട്രിപോയിന്റ് വഴി രജിസ്റ്റർ ചെയ്ത കോൾബാക്കുകൾ ട്രിഗർ ചെയ്യുന്നു
- പ്ലേസ്ഹോൾഡർ പൊരുത്തപ്പെടുത്തൽ: `$esc()` ഒരു നോ-ഓപ്പ് ഡീബൈൻഡ് ഫംഗ്ഷൻ തിരികെ നൽകുന്നു, ബിസിനസ് കോഡ് നിബന്ധനയില്ലാതെ വിളിക്കാൻ സഹായിക്കുന്നു

### പേജ് ലൈഫ്‌സൈക്കിളും റിഫ്രഷും

`@webc.site/lynx/page.js` എന്നതിൽ നിന്ന് ഇമ്പോർട്ട് ചെയ്യുക:

- `pageInit(page)`: പേജിന്റെ റൂട്ട് നോഡ് `PAGE`-ഉം `__GetElementUniqueID` ഐഡന്റിഫയറും രേഖപ്പെടുത്തുന്നു
- `renderFlagSet(flag)`: ആദ്യ ഫ്രെയിമിന്റെ സിങ്ക്രണസ് റെൻഡറിംഗ് ഘട്ടത്തിലാണോ എന്ന് അടയാളപ്പെടുത്തുന്നു; ഈ സമയത്ത് അധിക മൈക്രോടാസ്ക് റിഫ്രഷുകൾ ക്യൂ ചെയ്യില്ല
- `flushSchedule()` / `flushNow()`: മൈക്രോടാസ്ക് ഉപയോഗിച്ച് പല DOM പ്രിമിറ്റീവ് മാറ്റങ്ങളും സംയോജിപ്പിച്ച് ഒറ്റയ്ക്ക് `__FlushElementTree` വിളിക്കുന്നു

### ഡ്യുവൽ-ത്രെഡ് ഭാഷാ പാക്കേജ് ബ്രിഡ്ജിംഗ്

`@webc.site/lynx/bridge.js` എന്നതിൽ നിന്ന് ഇമ്പോർട്ട് ചെയ്യുക (`MSG_I18N_LOAD`, `MSG_I18N_DATA` എന്നീ കോൺസ്റ്റന്റുകൾ `const.js`-ൽ നിർവചിച്ചിരിക്കുന്നു):

- `mtsI18nBind(onMessage, i18nApply)`: മെയിൻ ത്രെഡിൽ `webc:i18n:data` ലിസൻ ചെയ്യുകയും ഭാഷാ പാക്കേജ് ലഭിച്ചാൽ റൺടൈം കാഷിൽ എഴുതി പേജ് റിഫ്രഷ് ട്രിഗർ ചെയ്യുകയും ചെയ്യുന്നു
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: ബാക്ക്ഗ്രൗണ്ട് ത്രെഡിൽ `webc:i18n:load` ലിസൻ ചെയ്യുകയും `lang_map` അനുസരിച്ച് അനുബന്ധ ഭാഷയുടെ കോംപാക്ട് JSON പാക്കേജ് അഭ്യർത്ഥിച്ച് മെയിൻ ത്രെഡിലേക്ക് തിരികെ അയയ്ക്കുകയും ചെയ്യുന്നു

### clipWrite

`@webc.site/lynx/clip.js` എന്നതിൽ നിന്ന് ഇമ്പോർട്ട് ചെയ്ത്, `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` വഴി ഹോസ്റ്റിന്റെ ക്ലിപ്പ്ബോർഡിൽ ഉള്ളടക്കം എഴുതുന്നു.

### scrollBind

`@webc.site/lynx/scroll.js` എന്നതിൽ നിന്ന് ഇമ്പോർട്ട് ചെയ്യുക:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view`-ന്റെ സ്ക്രോൾ ദിശ സജ്ജീകരിക്കുകയും സിസ്റ്റം സ്ക്രോൾ ബാർ ഒളിപ്പിക്കുകയും ചെയ്യുന്നു; `scroll`, `contentsizechanged` ഇവന്റുകൾ ലിസൻ ചെയ്ത് സ്ലൈഡറിന്റെ സ്ഥാനവും സുതാര്യതയും സിങ്ക് ചെയ്യുന്നു; `[sync, unmount]` തിരികെ നൽകുന്നു.
