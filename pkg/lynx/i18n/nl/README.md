# @webc.site/lynx

React-vrije [Lynx](https://lynxjs.org/) laag-niveau Element PAPI-wrapper en dual-thread multilingual bruggenbibliotheek.

Biedt nodeprimitieven die overeenkomen met de signatuur van [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), zodat dezelfde componentcode zonder framework-runtime-laag direct kan worden gecompileerd naar `main.lynx.bundle`.

## Gebruik

Demo afkomstig uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Mount de cross-platform tellerweergave op de Lynx-paginarootnode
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

Bij het opstarten van mainthread en backgroundthread kunnen respectievelijk `mtsI18nBind`, `btsI18nBind` en `eventDispatch` worden aangesloten voor rendering en on-demand ophalen:

```js
globalThis.__webcEvent = eventDispatch
```

## Interface

### Node- en eventprimitieven

De default entry exporteert een set primitieven die overeenkomt met de Web-signatuur:

- Node-creatie: `$new`, `$div`, `$b`, `$span`, `$a` (gemapt naar `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) en `$root()`
- Node-updates: `$txt(el, text)` (intern via `WeakMap` worden `__CreateText` en `__CreateRawText` bijgehouden en gebundeld in microtask-updates), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Eventmechanisme: `$on(el, evt, fn)` multiplexeert `__AddEvent` via tokens en callbackverzamelingen (`click` wordt gemapt naar `tap`); `eventDispatch(token, evt_data)` wordt vanuit de globale entry gerouteerd om geregistreerde callbacks uit te voeren
- Placeholder-compatibiliteit: `$esc()` retourneert een no-op-unbindfunctie, zodat de businesscode deze onvoorwaardelijk kan aanroepen

### Paginalevenscyclus en vernieuwing

Importeer uit `@webc.site/lynx/page.js`:

- `pageInit(page)`: registreert de paginahoofnode `PAGE` en de `__GetElementUniqueID`-identifier
- `renderFlagSet(flag)`: markeert of de synchronous-renderingfase van de eerste frame actief is; hierbij wordt geen extra microtask-vernieuwing ingescheduled
- `flushSchedule()` / `flushNow()`: bundelt meerdere DOM-primitieve wijzigingen via microtasks en roept `__FlushElementTree` centraal aan

### Dual-thread i18n-bruggen

Importeer uit `@webc.site/lynx/bridge.js` (de constanten `MSG_I18N_LOAD` en `MSG_I18N_DATA` zijn gedefinieerd in `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: luistert op de mainthread naar `webc:i18n:data`; bij ontvangst van het taalpakket wordt dit naar de runtime-cache geschreven en wordt een paginavernieuwing getriggerd
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: luistert op de backgroundthread naar `webc:i18n:load`, vraagt op basis van `lang_map` het compacte JSON-pakket voor de betreffende taal op en stuurt dit terug naar de mainthread

### clipWrite

Importeer uit `@webc.site/lynx/clip.js`; schrijft via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` klembordinhoud naar de host.

### scrollBind

Importeer uit `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: stelt de scrollrichting van `scroll-view` in en verbergt de systeemscrollbar, luistert naar `scroll`- en `contentsizechanged`-events om de sliderpositie en transparantie te synchroniseren, retourneert `[sync, unmount]`.
