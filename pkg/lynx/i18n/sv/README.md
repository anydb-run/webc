# @webc.site/lynx

Ett låggradigt Element PAPI-inläggnings- och tvåtrådsflerspråkigt bryggbibliotek för [Lynx](https://lynxjs.org/), utan React.

Tillhandahåller knutprimitiver med signaturer som matchar [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), så att samma komponentkod kan kompileras direkt till `main.lynx.bundle` utan ramtidslager.

## Användning

Exempel från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Montera plattformsoberoende räkneverksvy på Lynx-sidans rotknut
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

Huvudtråden och bakgrundstråden kan vid start respektive ansluta till `mtsI18nBind`, `btsI18nBind` och `eventDispatch` för att fullborda rendering och efterfrågan vid behov:

```js
globalThis.__webcEvent = eventDispatch
```

## Gränssnitt

### Knut- och händelseprimitiver

Standardinträget exporterar en primitivsamling med signaturer som matchar Web-sidan:

- Knutskapning: `$new`, `$div`, `$b`, `$span`, `$a` (mappat till `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) och `$root()`
- Knutuppdatering: `$txt(el, text)` (intern underhålls `__CreateText` och `__CreateRawText` via `WeakMap` och samlas i mikropassuppdatering), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Händelsemekanism: `$on(el, evt, fn)` multiplexar `__AddEvent` baserat på token och kallbacksamlingar (mappar `click` till `tap`); `eventDispatch(token, evt_data)` vidarebefordras från det globala inträget för att utlösa registrerade kallbackar
- Platshållarkompatibilitet: `$esc()` returnerar en no-op-avbindningsfunktion, vilket underlättar villkorslösa anrop i affärskoden

### Sidans livscykel och uppdatering

Importera från `@webc.site/lynx/page.js`:

- `pageInit(page)`: registrerar sidans rotknut `PAGE` samt identifikatorn `__GetElementUniqueID`
- `renderFlagSet(flag)`: markerar om man befinner sig i den första ramens synkrona renderingsfas; under denna fas tas inga extra mikropassuppdateringar i kö
- `flushSchedule()` / `flushNow()`: samlar flera DOM-primitiveändringar i mikropass och kallar `__FlushElementTree` enhetligt

### Tvåtråds språkpaketbrygga

Importera från `@webc.site/lynx/bridge.js` (konstantnamnen `MSG_I18N_LOAD` och `MSG_I18N_DATA` definieras i `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: lyssnar i huvudtråden på `webc:i18n:data`; vid mottagande av språkpaket skrivs det till körcachen och en siduppdatering utlöses
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: lyssnar i bakgrundstråden på `webc:i18n:load` och begär, enligt `lang_map`, det kompakta JSON-paketet för det angivna språket och sänder det tillbaka till huvudtråden

### clipWrite

Importera från `@webc.site/lynx/clip.js` och skriv urklipsinnehåll till värdmiljön via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importera från `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: ställer in rullningsriktningen för `scroll-view` och döljer systemrullningslistan, lyssnar på händelserna `scroll` och `contentsizechanged` för att synka skjutreglens position och opacitet, och returnerar `[sync, unmount]`.
