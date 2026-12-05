# @webc.site/lynx

Nizkonivojski ovoj Element PAPI za [Lynx](https://lynxjs.org/) brez React ter dvonitna večjezična mostna knjižnica.

Ponuja vozliščne primitive z enakimi podpisi kot [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), tako da se ista koda komponente brez izvajalne plasti ogrodja lahko neposredno prevede v `main.lynx.bundle`.

## Uporaba

Demo izhaja iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Pripenjanje večplatformnega pogleda števca na korensko vozlišče strani Lynx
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

Ob zagonu glavne niti in niti v ozadju se lahko ločeno povežejo `mtsI18nBind`, `btsI18nBind` in `eventDispatch` za upodabljanje in pridobivanje na zahtevo:

```js
globalThis.__webcEvent = eventDispatch
```

## Vmesnik

### Primitivi vozlišč in dogodkov

Privzeti vhod izvaža nabor primitivov z enakimi podpisi kot spletna različica:

- Ustvarjanje vozlišč: `$new`, `$div`, `$b`, `$span`, `$a` (preslikano v `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) in `$root()`
- Posodabljanje vozlišč: `$txt(el, text)` (notranje prek `WeakMap` vzdržuje `__CreateText` in `__CreateRawText` ter ju združi v osvežitev z mikronalogami), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mehanizem dogodkov: `$on(el, evt, fn)` na podlagi žetonov in zbirk povratnih klicev multipleksira `__AddEvent` (preslika `click` v `tap`); `eventDispatch(token, evt_data)` prek globalnega vhoda posreduje in sproži registrirane povratne klice
- Združljivostni nadomestek: `$esc()` vrne neaktivno funkcijo za odvezavo, da jo lahko poslovna logika brezpogojno pokliče

### Življenjski cikel strani in osveževanje

Uvozi iz `@webc.site/lynx/page.js`:

- `pageInit(page)`: zabeleži korensko vozlišče strani `PAGE` in identifikator `__GetElementUniqueID`
- `renderFlagSet(flag)`: označi, ali je v teku sinhrono upodabljanje prvega kadra, med katerim se dodatne osvežitve z mikronalogami ne uvrščajo v čakalno vrsto
- `flushSchedule()` / `flushNow()`: z mikronalogami združi več sprememb DOM primitivov in enotno pokliče `__FlushElementTree`

### Dvonitni most za jezikovne pakete

Uvozi iz `@webc.site/lynx/bridge.js` (imeni konstant `MSG_I18N_LOAD` in `MSG_I18N_DATA` sta definirani v `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: v glavni niti posluša `webc:i18n:data`, po prejemu jezikovnega paketa ga zapiše v predpomnilnik izvajalnega okolja in sproži osvežitev strani
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: v niti v ozadju posluša `webc:i18n:load`, glede na `lang_map` zahteva zgoščen paket JSON za ustrezen jezik in ga pošlje nazaj glavni niti

### clipWrite

Uvozi iz `@webc.site/lynx/clip.js`, prek `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` gostitelju zapiše vsebino odložišča.

### scrollBind

Uvozi iz `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: nastavi smer drsenja `scroll-view` in skrije sistemsko drsno vrstico, posluša dogodka `scroll` in `contentsizechanged` ter sinhronizira položaj in prosojnost drsnika, vrne `[sync, unmount]`.
