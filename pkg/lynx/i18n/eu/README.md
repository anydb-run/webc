# @webc.site/lynx

React gabe, [Lynx](https://lynxjs.org/) oinarrizko Elementu PAPI inguratzea eta bi-ehun hizkuntza-uhartze liburutegia.

Ematen ditu `[@webc.site/web](https://www.npmjs.com/package/@webc.site/web)`-en sinaduraren berdina duten nodo-primariak, horrela komponente-kode bera, frameworkaren exekuzio-geruza gabe, zuzenean `main.lynx.bundle` konpilatu dezakeen.

## Erabilera

Erakusaldia [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) fitxategitik dator:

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

// Kros-geratuko zenbatzaile-bista Lynx orrialdearen erro-nodora gehitu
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

Goiburuko ehunean eta atzeko-ehunean abian, `mtsI18nBind`, `btsI18nBind` eta `eventDispatch` banaka barner ditzakete, irudikatzea eta eskaeran oinarritutako datu-eskuraketa osatzeko:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfazea

### Nodo eta gertaera primariak

Sarrera lehenetsiak Web aldeko sinaduraren berdina duten primari multzoa esportatzen du:

- Nodo sortzea: `$new`, `$div`, `$b`, `$span`, `$a` (mapatuta `__CreateView` / `__CreateText` / `__CreateElement`-ra), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) eta `$root()`
- Nodo eguneratzea: `$txt(el, text)` (barnealdean `WeakMap`-aren bidez `__CreateText` eta `__CreateRawText` mantentzen ditu, eta mikrogertaera freskadan elkartzen ditu), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Gertaera mekanismoa: `$on(el, evt, fn)` tokenen eta deialdi-funtzio multzoan oinarrituta `__AddEvent` multiplexatzen du (`click` `tap`-ra mapatuta); `eventDispatch(token, evt_data)` sarrera orokorraren bidez erregistratutako deialdi-funtzioak erakusten ditu
- Huts-lehiaketa konpatibiltasuna: `$esc()` ekintza huts dezaute-funtzioa itzultzen du, negozioak baldintzarik deitu ahal izan dezan

### Orrialde bizkoroa eta freskadura

`@webc.site/lynx/page.js`-tik inportatzen da:

- `pageInit(page)`: orrialdearen erro-nodoa `PAGE` eta `__GetElementUniqueID` identifikazioa erregistratzen du
- `renderFlagSet(flag)`: lehen markoko sinkronizazio-irudikatze fasean dagoela adierazten du; tartean ez da mikrogertaera freskadura gehiago ilaran jartzen
- `flushSchedule()` / `flushNow()`: mikrogertaeren bidez hainbat DOM primari aldaketa elkartzen ditu, eta `__FlushElementTree` deitu du modu unifikatuan

### Bi-ehun hizkuntza-pakete uhartzea

`@webc.site/lynx/bridge.js`-tik inportatzen da (konstante izenak `MSG_I18N_LOAD`, `MSG_I18N_DATA`, `const.js`-an definituta):

- `mtsI18nBind(onMessage, i18nApply)`: goiburuko ehunean `webc:i18n:data` entzuten du; hizkuntza-paketea jaso ondoren, exekuzio-cachean idazten du eta orrialde freskada erakiten du
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: atzeko-ehunean `webc:i18n:load` entzuten du; `lang_map`-aren arabera hizkuntza dagokion konpaktu JSON paketea eskatzen du eta goiburuko ehunari berari bidaltzen dio

### clipWrite

`@webc.site/lynx/clip.js`-tik inportatzen da; `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` bidez ostalarriari artelanpen edukia idazten dio.

### scrollBind

`@webc.site/lynx/scroll.js`-tik inportatzen da:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: `scroll-view` mugimendu norabidea ezartzen du eta sistemaren scroll barra ezkutatzen du; `scroll` eta `contentsizechanged` gertaerei entzuten die txuleta posizioa eta iragankortasuna sinkronizatzeko, `[sync, unmount]` itzultzen du.
