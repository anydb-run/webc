# @webc.site/lynx

Bibliotēka bez React, kas iesaiņo [Lynx](https://lynxjs.org/) apakšslāņa Element PAPI un nodrošina divu pavedienu daudzvalodu tiltu.

Piedāvā mezglu primitīvus ar tādu pašu sīgnatūru kā [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), ļaujot vienam un tam pašam komponentu kodam bez ietvara darbības slāņa tieši kompilēties par `main.lynx.bundle`.

## Izmantošana

Demo piemērs no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Pievieno starpplatformu skaitītāja skatu Lynx lapas saknes mezglam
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

Startējot galvenajā un fona pavedienā var attiecīgi pieslēgt `mtsI18nBind`, `btsI18nBind` un `eventDispatch`, lai pabeigtu atveidošanu un nepieciešamības gadījumā ielādētu datus:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfeisi

### Mezglu un notikumu primitīvi

Noklusējuma ieejas punkts eksportē primitīvu kopumu ar tādu pašu sīgnatūru kā Web platformā:

- Mezglu izveide: `$new`, `$div`, `$b`, `$span`, `$a` (attēlo uz `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) un `$root()`
- Mezglu atjaunināšana: `$txt(el, text)` (iekšpusē ar `WeakMap` uztur `__CreateText` un `__CreateRawText` un apvieno mikro uzdevumu atjaunināšanā), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Notikumu mehānisms: `$on(el, evt, fn)` balstoties uz žetonu un atgriezenisko saucienu kolekcijas daudzkārtēji izmanto `__AddEvent` (`click` attēlo kā `tap`); `eventDispatch(token, evt_data)` no globālā ieejas punkta pārsūta un aktivizē reģistrētos atgriezeniskos saucienus
- Vietas saderība: `$esc()` atgriež tukšdarbības atvienošanas funkciju, lai lietojumprogramma to varētu izsaukt bez nosacījumiem

### Lapas dzīves cikls un atjaunināšana

Importējiet no `@webc.site/lynx/page.js`:

- `pageInit(page)`: reģistrē lapas saknes mezglu `PAGE` un `__GetElementUniqueID` identifikatoru
- `renderFlagSet(flag)`: iezīmē, vai notiek pirmā kadra sinhronā atveidošana; šajā laikā papildus mikro uzdevumu atjaunināšana rindā netiek pievienota
- `flushSchedule()` / `flushNow()`: ar mikro uzdevumiem apvieno vairākas DOM primitīvu izmaiņas un vienoti izsauc `__FlushElementTree`

### Divu pavedienu valodas pakotņu tilts

Importējiet no `@webc.site/lynx/bridge.js` (konstantes `MSG_I18N_LOAD` un `MSG_I18N_DATA` ir definētas failā `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: galvenajā pavedienā klausās uz `webc:i18n:data`; saņemot valodas pakotni, ieraksta darbības laika kešatmiņā un izraisa lapas atjaunināšanu
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: fona pavedienā klausās uz `webc:i18n:load`, pēc `lang_map` pieprasa attiecīgās valodas kompaktu JSON pakotni un pārsūta atpakaļ galvenajam pavedienam

### clipWrite

Importējiet no `@webc.site/lynx/clip.js`, ar `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ierakstiet starpliktuves saturu saimniekprogrammai.

### scrollBind

Importējiet no `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: iestata `scroll-view` ritināšanas virzienu un paslēpj sistēmas ritināšanas joslu, klausās uz `scroll` un `contentsizechanged` notikumiem, lai sinhronizētu slīdņa pozīciju un caurredzamību, un atgriež `[sync, unmount]`.
