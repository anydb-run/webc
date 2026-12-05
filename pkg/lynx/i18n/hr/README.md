# @webc.site/lynx

Biblioteka za nisko razinske Element PAPI omotače i dvonitni višejezični most za [Lynx](https://lynxjs.org/) – bez Reacta.

Primitivi čvorova s potpisima usklađenima s [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), omogućujući istom kodu komponenti da se izravno kompilira u `main.lynx.bundle` bez sloja pokretanja okvira.

## Korištenje

Demo iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Poveži preplatformski pogled brojača na korijenski čvor Lynx stranice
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

Glavna nit i pozadinska nit pri pokretanju mogu se odvojeno povezati s `mtsI18nBind`, `btsI18nBind` i `eventDispatch` za renderiranje i učitavanje po potrebi:

```js
globalThis.__webcEvent = eventDispatch
```

## Sučelje

### Primitivi čvorova i događaja

Zadani ulaz izvozi skup primitiva s potpisima usklađenima s Web stranom:

- Stvaranje čvorova: `$new`, `$div`, `$b`, `$span`, `$a` (mapira se na `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) i `$root()`
- Ažuriranje čvorova: `$txt(el, text)` (unutrašnje održavanje `__CreateText` i `__CreateRawText` putem `WeakMap` s spajanjem u mikro-zadatak za osvježavanje), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mehanizam događaja: `$on(el, evt, fn)` na temelju tokena i skupa povratnih funkcija višeputno multiplexira `__AddEvent` (mapira `click` u `tap`); `eventDispatch(token, evt_data)` s globalnog ulaza preusmjerava i pokreće registrirane povratne funkcije
- Sukladnost s placeholderom: `$esc()` vraća no-op funkciju za odspajanje, omogućujući nesuvjetno pozivanje iz poslovnog koda

### Životni ciklus stranice i osvježavanje

Uvoz iz `@webc.site/lynx/page.js`:

- `pageInit(page)`: bilježi korijenski čvor stranice `PAGE` i oznaku `__GetElementUniqueID`
- `renderFlagSet(flag)`: označava nalazi li se u fazi sinhronog renderiranja prvog okvira, tijekom koje se ne dodatno redovisju mikro-zadaci osvježavanja
- `flushSchedule()` / `flushNow()`: spaja više DOM primitivnih promjena putem mikro-zadaka i jedinstveno poziva `__FlushElementTree`

### Dvonitni most za jezične pakete

Uvoz iz `@webc.site/lynx/bridge.js` (nazivi konstanti `MSG_I18N_LOAD`, `MSG_I18N_DATA` definirani u `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: na glavnoj niti nadzire `webc:i18n:data`, nakon prijema jezičnog paketa upisuje u runtime keš i pokreće osvježavanje stranice
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: na pozadinskoj niti nadzire `webc:i18n:load`, prema `lang_map` traži kompaktan JSON paket odgovarajućeg jezika i vraća ga glavnoj niti

### clipWrite

Uvoz iz `@webc.site/lynx/clip.js`, pisanje sadržaja međuspremnika na domaćina putem `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Uvoz iz `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: postavlja smjer pomicanja `scroll-view` i sakriva sustavne trake za pomicanje, nadzire `scroll` i `contentsizechanged` događaje za sinkronizaciju položaja i prozirnosti klizača, vraća `[sync, unmount]`.
