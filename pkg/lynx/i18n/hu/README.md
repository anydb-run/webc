# @webc.site/lynx

React nélküli [Lynx](https://lynxjs.org/) alsószintű Element PAPI-burkolat és két szálú, többnyelvű hídkönyvtár.

A(z) [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) aláírással megegyező csomópont-primítívumokat biztosít, így ugyanaz az összetevőkód keretrendszer-futtatóréteg nélkül közvetlenül `main.lynx.bundle`-re fordítható.

## Használat

A bemutató a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) fájlból származik:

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

// A többplatformos számlálónézet csatolása a Lynx-oldal gyökércsomópontjához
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

A főfolyam és a háttérfolyam indításakor külön csatolhatók a `mtsI18nBind`, a `btsI18nBind` és az `eventDispatch`, így elvégezhető a megjelenítés és az igény szerinti betöltés:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfészek

### Csomópont- és eseményprimítívumok

Az alapértelmezett belépési pont a Web-oldallal megegyező aláírású primítívumkészletet exportálja:

- Csomópontlétrehozás: `$new`, `$div`, `$b`, `$span`, `$a` (a `__CreateView` / `__CreateText` / `__CreateElement` elemekre leképezve), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) és `$root()`
- Csomópontfrissítés: `$txt(el, text)` (belsőleg `WeakMap` alapján kezeli a `__CreateText` és a `__CreateRawText` elemeket, mikrofeladatba tömörítve a frissítést), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Eseménymechanizmus: a `$on(el, evt, fn)` tokenek és visszehívás-készletek alapján multiplexeli a `__AddEvent` funkciót (a `click`-et `tap`-ra képezi le); az `eventDispatch(token, evt_data)` a globális belépési ponton keresztül továbbítja és kiváltja a regisztrált visszehívásokat
- Helyfoglaló kompatibilitás: az `$esc()` egy üresműveletet végrehajtó leválasztási függvényt ad vissza, így a business-kód feltétel nélkül meghívhatja

### Oldal-életciklus és frissítés

Importálás a `@webc.site/lynx/page.js` modulszorból:

- `pageInit(page)`：rögzíti az oldal gyökércsomópontját, a `PAGE`-et, valamint a `__GetElementUniqueID` azonosítót
- `renderFlagSet(flag)`：megjelöli, hogy az oldal éppen az első képkocka szinkronos megjelenítési szakaszában van-e; ezalatt nem kerülnek további mikrofeladatok a frissítési sorba
- `flushSchedule()` / `flushNow()`：mikrofeladatokba tömöríti a DOM-primítívumok többszörös módosításait, majd egységesen meghívja a `__FlushElementTree` funkciót

### Két szálú nyelvi csomaghíd

Importálás a `@webc.site/lynx/bridge.js` modulszorból (a `MSG_I18N_LOAD` és a `MSG_I18N_DATA` konstansok a `const.js`-ben vannak definiálva):

- `mtsI18nBind(onMessage, i18nApply)`：a főfolyamon figyel a `webc:i18n:data` eseményre; a nyelvi csomag fogadásakor a futtatóidejű gyorsítótárba írja, majd frissíti az oldalt
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：a háttérfolyamon figyel a `webc:i18n:load` eseményre; a `lang_map` alapján lekéri az adott nyelv kompakt JSON-csomagját, majd visszaküldi a főfolyamnak

### clipWrite

Importálás a `@webc.site/lynx/clip.js` modulszorból; a `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` segítségével szöveget ír a host vágólapjára.

### scrollBind

Importálás a `@webc.site/lynx/scroll.js` modulszorból:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：beállítja a `scroll-view` görgetési irányát, elrejti a rendszeres görgetősávot, figyeli a `scroll` és a `contentsizechanged` eseményeket, szinkronizálja a csúszka helyzetét és átlátszóságát, majd visszaadja a `[sync, unmount]` értéket.
