# @webc.site/lynx

'n [Lynx](https://lynxjs.org/) onderliggende Element PAPI-inkapseling en tweetraadse meertalige bruggiebiblioteek sonder React.

Verskaf nodoprimitiewe wat ooreenstem met die API van [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), sodat dieselfde komponentkode direk na `main.lynx.bundle` gekompileer kan word sonder 'n raamwerk-uitvoeringslaag.

## Gebruik

Die demonstrasie kom uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Koppel die multiplatform-tellervisie aan die Lynx-bladsy se wortelknooppunt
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

Wanneer die hooftried en agtergrondtried gestart word, kan hulle onderskeidelik by `mtsI18nBind`, `btsI18nBind` en `eventDispatch` aangesluit word om rendering en ophaling op versoek te voltooi:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfases

### Nod- en gebeurtenisprimitiewe

Die verstek-ingangspunt voer 'n versameling primitiewe uit wat ooreenstem met die Web-kant API:

- Nodoskepping: `$new`, `$div`, `$b`, `$span`, `$a` (gemap na `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) en `$root()`
- Nodoupdatering: `$txt(el, text)` (onderhou `__CreateText` en `__CreateRawText` binne-in 'n `WeakMap` en kombineer in mikrotaakverversing), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Gebeurtenismeganisme: `$on(el, evt, fn)` gebruik tokens en 'n terugroepversameling om `__AddEvent` te multioplei (koppel `click` aan `tap`); `eventDispatch(token, evt_data)` word van die globale ingangspunt uit gestuur om geregistreerde terugroepe te aktiveer
- Plaathouerkompatibiliteit: `$esc()` gee 'n nuloperasie-ontbindingsfunksie terug, sodat bedryf dit sonder voorwaardes kan aanroep

### Bladsylewensiklus en verversing

Voer in vanaf `@webc.site/lynx/page.js`:

- `pageInit(page)`: Registreer die bladsy se wortelknooppunt `PAGE` en die `__GetElementUniqueID`-identifiseerder
- `renderFlagSet(flag)`: Merk of die bladsy in die eerste-raam-sinkrone renderfase is; gedurende hierdie fase word geen bykomende mikrotaakverversings in die tou geplaas nie
- `flushSchedule()` / `flushNow()`: Kombineer verskeie DOM-primitiewe-veranderinge met mikrotake en roep `__FlushElementTree` eenmalig aan

### Tweetraadse taalpak-brug

Voer in vanaf `@webc.site/lynx/bridge.js` (die konstantenames `MSG_I18N_LOAD` en `MSG_I18N_DATA` word in `const.js` gedefinieer):

- `mtsI18nBind(onMessage, i18nApply)`: Luister in die hooftried na `webc:i18n:data`; wanneer 'n taalpakket ontvang word, skryf dit na die tydkragkas en dryf die bladsyverversing aan
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Luister in die agtergrondtried na `webc:i18n:load`, vra die gekompakte JSON-pakket vir die ooreenstemmende taal volgens `lang_map` en stuur dit terug na die hooftried

### clipWrite

Voer in vanaf `@webc.site/lynx/clip.js` en skryf klipbordinhoud na die gasheer via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Voer in vanaf `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Stel die skroolorigting van `scroll-view` in en verberg die stelselskrolbalk; luister na `scroll`- en `contentsizechanged`-gebeurtenisse om die skuifblok se posisie en deursigtigheid te sinchroniseer, en gee `[sync, unmount]` terug.
