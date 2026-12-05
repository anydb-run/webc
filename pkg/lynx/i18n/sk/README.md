# @webc.site/lynx

Nízkoúrovňové zapuzdrenie Element PAPI pre [Lynx](https://lynxjs.org/) bez Reactu a knižnica pre dvojvláknové viacjazyčné premostenie.

Poskytuje uzlové primitívy so zhodným podpisom ako [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), takže ten istý kód komponentu sa dá bez runtime vrstvy frameworku skompilovať priamo do `main.lynx.bundle`.

## Použitie

Ukážka pochádza z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Pripojí zobrazenie počítadla naprieč platformami ku koreňovému uzlu stránky Lynx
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

Pri štarte hlavného vlákna a vlákna na pozadí možno samostatne zapojiť `mtsI18nBind`, `btsI18nBind` a `eventDispatch` na dokončenie vykresľovania a načítavania na požiadanie:

```js
globalThis.__webcEvent = eventDispatch
```

## Rozhranie

### Primitívy uzlov a udalostí

Predvolený vstup exportuje množinu primitív so zhodnými podpismi ako na strane Webu:

- Vytváranie uzlov: `$new`, `$div`, `$b`, `$span`, `$a` (mapované na `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) a `$root()`
- Aktualizácia uzlov: `$txt(el, text)` (interne spravuje `__CreateText` a `__CreateRawText` pomocou `WeakMap` a zlučuje ich do obnovy v mikrotaske), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mechanizmus udalostí: `$on(el, evt, fn)` multiplexuje `__AddEvent` na základe tokenu a množiny spätných volaní (mapuje `click` na `tap`); `eventDispatch(token, evt_data)` z globálneho vstupu preposiela a spúšťa zaregistrované spätné volania
- Kompatibilita so zástupným znakom: `$esc()` vracia odväzovaciu funkciu bez operácie, aby ju obchodná logika mohla volať bezpodmienečne

### Životný cyklus stránky a obnova

Import z `@webc.site/lynx/page.js`:

- `pageInit(page)`: zaznamená koreňový uzol stránky `PAGE` a identifikátor `__GetElementUniqueID`
- `renderFlagSet(flag)`: označí, či ide o fázu synchronného vykresľovania prvého snímku, počas ktorej sa nepridáva ďalšia obnova do mikrotasku
- `flushSchedule()` / `flushNow()`: pomocou mikrotasku zlúči viacero zmien DOM primitív a jednotne zavolá `__FlushElementTree`

### Dvojvláknové premostenie jazykových balíkov

Import z `@webc.site/lynx/bridge.js` (názvy konštánt `MSG_I18N_LOAD`, `MSG_I18N_DATA` sú definované v `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: v hlavnom vlákne počúva na `webc:i18n:data`, po prijatí jazykového balíka ho zapíše do runtime cache a spustí obnovu stránky
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: vo vlákne na pozadí počúva na `webc:i18n:load`, podľa `lang_map` vyžiada kompaktný JSON balík zodpovedajúceho jazyka a pošle ho späť hlavnému vláknu

### clipWrite

Import z `@webc.site/lynx/clip.js`, obsah schránky sa do hostiteľa zapisuje cez `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Import z `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: nastaví smer posúvania `scroll-view` a skryje systémový posuvník, počúva udalosti `scroll` a `contentsizechanged`, synchronizuje polohu a priehľadnosť jazdca a vracia `[sync, unmount]`.
