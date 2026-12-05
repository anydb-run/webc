# @webc.site/lynx

Utenom React er [Lynx](https://lynxjs.org/) en underliggende Element PAPI-innpakning og et flertrådet flerspråklig brokoblingsbibliotek.

Tilby node-primitiver med signatur som er identisk med [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), slik at den samme komponentkoden kan kompileres direkte til `main.lynx.bundle` uten et rammeverk for kjøretid.

## Bruk

Eksempel fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Monter tverrplattform-tellervisningen på rotenoden til Lynx-siden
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

Hovedtråden og bakgrunnstråden kan ved oppstart kobles til henholdsvis `mtsI18nBind`, `btsI18nBind` og `eventDispatch` for å fullføre gjengivelsen og hente innholdet ved behov:

```js
globalThis.__webcEvent = eventDispatch
```

## Grensesnitt

### Primitiver for noder og hendelser

Eksporterer som standard en samling primitiver som samsvarer med signaturene for nettversjonen:

- Nodelagring: `$new`, `$div`, `$b`, `$span`, `$a` (mappes til `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) og `$root()`
- Nodeoppdatering: `$txt(el, text)` (vedlikeholder internt `__CreateText` og `__CreateRawText` via en `WeakMap` og slår dem sammen i oppdateringer i mikrooppdrag), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Hendelsesmekanisme: `$on(el, evt, fn)` bruker tokener og en samling tilbakekall for å multiplekse `__AddEvent` (mapper `click` til `tap`); `eventDispatch(token, evt_data)` videresendes fra den globale inngangen for å utløse registrerte tilbakekall
- `$esc()` returnerer en tom avknytningsfunksjon, slik at forretningslogikk kan kalle den uten betingelser

### Sidens livssyklus og oppdatering

Importer fra `@webc.site/lynx/page.js`:

- `pageInit(page)`: Registrerer sidens rotknute `PAGE` samt identifikatoren `__GetElementUniqueID`
- `renderFlagSet(flag)`: Markerer om systemet befinner seg i synkroniseringsfasen for første bilde; i denne perioden legges det ikke til ekstra mikrooppgaver i køen for oppdatering
- `flushSchedule()` / `flushNow()`: Samler flere endringer i DOM-primitiver i mikrooppgaver og kaller deretter `__FlushElementTree` én gang

### Brygge for språkpakker mellom to tråder

Importer fra `@webc.site/lynx/bridge.js` (konstantene `MSG_I18N_LOAD` og `MSG_I18N_DATA` er definert i `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Lytter i hovedtråden etter `webc:i18n:data`, skriver språkpakken til kjøreminnet når den mottas og utløser en sideoppdatering
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Lytter i bakgrunnstråden etter `webc:i18n:load`, henter den kompakte JSON-pakken for språket som angis i `lang_map` og sender den tilbake til hovedtråden

### clipWrite

Importer fra `@webc.site/lynx/clip.js` og skriv innhold til vertens utklippstavle ved hjelp av `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importer fra `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Angir rulleorienteringen til `scroll-view` og skjuler systemets rullefelt. Lytter til hendelsene `scroll` og `contentsizechanged` for å synkronisere posisjonen og gjennomsiktigheten til rullefeltet, og returnerer `[sync, unmount]`.
