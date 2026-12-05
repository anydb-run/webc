# @webc.site/lynx

React-fri lavniveau-element-PAPI-indspejling og to-tråds flersprogs bro-bibliotek til [Lynx](https://lynxjs.org/).

Leverer node-primitives med samme signatur som [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), så samme komponentkode kan kompileres direkte til `main.lynx.bundle` uden et framework-runtime-lag.

## Brug

Eksemplet stammer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Monter tværplatforms tæller-view på Lynx-sidens rodnode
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

Ved opstart kan hovedtråden og baggrundstråden respektive tilslutte `mtsI18nBind`, `btsI18nBind` og `eventDispatch` til rendering og hentning efter behov:

```js
globalThis.__webcEvent = eventDispatch
```

## Grænseflade

### Node- og hændelsesprimitives

Standardindgangen eksporterer et primitivesæt med samme signatur som web-udgaven:

- Nodeopretning: `$new`, `$div`, `$b`, `$span`, `$a` (mapperes til `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) og `$root()`
- Nodeopdatering: `$txt(el, text)` (vedligeholder intern `__CreateText` og `__CreateRawText` via `WeakMap` og samler dem i mikropåske-opdateringer), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Hændelsesmekanisme: `$on(el, evt, fn)` multiplexer `__AddEvent` baseret på tokens og callback-samlinger (mapper `click` til `tap`); `eventDispatch(token, evt_data)` videresendes fra den globale indgang for at udløse de registrerede callbacks
- Pladskompatibilitet: `$esc()` returnerer en no-op-afbindingsfunktion, så forretningslogikken kan kalde den ubetinget

### Sidelevetsklus og opdatering

Importeres fra `@webc.site/lynx/page.js`:

- `pageInit(page)`: Registrer sideens rodnode `PAGE` og `__GetElementUniqueID`-identifikationen
- `renderFlagSet(flag)`: Angiver om man befinder sig i den synkroniserede første-ramme-renderingfase, hvor der ikke ekstra kvoices mikropåske-opdateringer
- `flushSchedule()` / `flushNow()`: Samler flere DOM-primitiveændringer i en mikropåske og kalder `__FlushElementTree` samlet

### To-tråds sprogpakke-bro

Importeres fra `@webc.site/lynx/bridge.js` (konstantnavnene `MSG_I18N_LOAD` og `MSG_I18N_DATA` er defineret i `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Lytter i hovedtråden efter `webc:i18n:data`, skriver sprogpakken til runtime-cachen modtagelse og udløser sideopdatering
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Lytter i baggrundstråden efter `webc:i18n:load`, anmoder om den kompakte JSON-pakke for den angivne sprog baseret på `lang_map` og sender den tilbage til hovedtråden

### clipWrite

Importeres fra `@webc.site/lynx/clip.js`, skriver udklipsholderindhold til værten via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importeres fra `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Indstiller `scroll-view` rulle-retning og skjuler systemets rullebjælke, lytter efter `scroll` og `contentsizechanged` hændelser for at synkronisere gliderens position og gennemsigtighed, returnerer `[sync, unmount]`.
