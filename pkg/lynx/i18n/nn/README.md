# @webc.site/lynx

Ein lågnivå Element PAPI-omslutning og to-tråds fleirspråksbro-bibliotek for [Lynx](https://lynxjs.org/), utan React.

Gjer tilgjengeleg nodeprimitivar med signaturar som samsvarar med [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), slik at same komponentkode kan kompilerast direkte til `main.lynx.bundle` utan rammeverk-kjernelag.

## Bruk

Demonstrasjon frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Monter kryssplattformte tellarvisninga på rotnøda i Lynx-sida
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

Når hovudtråden og bakgrunnstråden startar, kan dei kvart for seg kople til `mtsI18nBind`, `btsI18nBind` og `eventDispatch` for å fullføre rendering og henting etter behov:

```js
globalThis.__webcEvent = eventDispatch
```

## Grensesnitt

### Node- og hendingsprimitivar

Standardinngangen eksporterer ei samling primitivar med signaturar som samsvarar med web-sida:

- Oppretting av noder: `$new`, `$div`, `$b`, `$span`, `$a` (kartlagt til `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) og `$root()`
- Oppdatering av noder: `$txt(el, text)` (internt vedlikeheld `__CreateText` og `__CreateRawText` via `WeakMap` og slår saman for mikrooppdragsoppdatering), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Hendingsmekanisme: `$on(el, evt, fn)` multiplexerer `__AddEvent` basert på token og callback-samlingar (mapper `click` til `tap`); `eventDispatch(token, evt_data)` blir vidaregjeve frå det globale innganget og utløyser registrerte callbacks
- Plasshaldarkompatibilitet: `$esc()` returnerer ein no-op-avløysingsfunksjon, slik at forretningslogikk kan kalle utan vilkår

### Sidelevingssyklus og oppdatering

Henta frå `@webc.site/lynx/page.js`:

- `pageInit(page)`: registrerer rotnøda for sida `PAGE` og identifikatoren `__GetElementUniqueID`
- `renderFlagSet(flag)`: markerer om ein er i den synkrone fyrste-ramme-renderingsfasen, der ingen ekstra mikrooppdragsoppdateringar blir køa
- `flushSchedule()` / `flushNow()`: slår saman fleire DOM-primitivendringar via mikrooppdrag, kallar `__FlushElementTree` samla

### To-tråds fleirspråksbro

Henta frå `@webc.site/lynx/bridge.js` (konstantnamna `MSG_I18N_LOAD` og `MSG_I18N_DATA` er definerte i `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: lyttar på hovudtråden på `webc:i18n:data`, skriv inn i runtime-cache og utløyser sideoppdatering etter mottaking av språkpakke
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: lyttar på bakgrunnstråden på `webc:i18n:load`, ber om kompakt JSON-pakke for det tilhøyrande språket i samsvar med `lang_map` og sender tilbake til hovudtråden

### clipWrite

Henta frå `@webc.site/lynx/clip.js`, skriv inn klippbrettinnhald til verten via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Henta frå `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: set `scroll-view`-rullerettning og gøym systemrullebjalka, lyttar på `scroll` og `contentsizechanged`-hendingsar for å synkronisere posisjon og gjennomsiktighet til rullebjalka, returnerer `[sync, unmount]`.
