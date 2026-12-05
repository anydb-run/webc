# @webc.site/lynx

Základní obal Element PAPI a vícivláknová vícejazyčná mostíková knihovna pro [Lynx](https://lynxjs.org/) bez Reactu.

Poskytnout uzlové primitiva s podpisem shodným s [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), aby bylo možné stejný komponentní kód přímo zkompilovat do `main.lynx.bundle` bez rámce běhové vrstvy.

## Užití

Ukázka pochází z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Připojit zobrazování napříč platformami k hlavnímu uzlu stránky Lynx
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

Hlavní a pozadí vlákno lze při spuštění propojit s `mtsI18nBind`, `btsI18nBind` a `eventDispatch` tak, aby bylo možné dokončit vykreslení a načítat obsah podle potřeby:

```js
globalThis.__webcEvent = eventDispatch
```

## Rozhraní

### Primitivy pro uzly a události

Exportovat výchozí vstupní bod a sadu primitivních prvků, jejichž podpis odpovídá webové verzi:

- Vytvoření uzlů: `$new`, `$div`, `$b`, `$span`, `$a` (přiřazeno k `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) a `$root()`
- Aktualizace uzlů: `$txt(el, text)` (interně udržuje `__CreateText` a `__CreateRawText` pomocí `WeakMap` a slučuje je do aktualizace mikroúloh), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mechanismus událostí: `$on(el, evt, fn)` pomocí tokenů a souboru zpětných voleb multiplexuje `__AddEvent` (převádí `click` na `tap`); `eventDispatch(token, evt_data)` přeposílá události z globálního vstupního bodu a spouští registrované zpětné volby.
- Kompatibilita placeholderů: `$esc()` vrací funkci pro odvolání bez operace, což umožňuje bezpodmínečné volání v rámci obchodní logiky

### Životní cyklus stránky a aktualizace

Importujte z `@webc.site/lynx/page.js`:

- `pageInit(page)`: zaznamená kořenový uzel stránky `PAGE` a identifikátor `__GetElementUniqueID`
- `renderFlagSet(flag)`: označí, zda probíhá synchronní vykreslování prvního snímku; během této fáze se další mikroúlohy pro aktualizaci do fronty nepřidávají
- `flushSchedule()` / `flushNow()`: pomocí mikroúloh sloučí více změn DOM a jednotně zavolá `__FlushElementTree`

### Propojení jazykových balíčků mezi dvěma vlákny

Importujte z `@webc.site/lynx/bridge.js` (konstanty `MSG_I18N_LOAD` a `MSG_I18N_DATA` jsou definovány v `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: v hlavním vlákně naslouchá události `webc:i18n:data`; po obdržení jazykového balíčku jej zapíše do mezipaměti běhového prostředí a spustí aktualizaci stránky
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: v pozadovém vlákně naslouchá události `webc:i18n:load`, podle `lang_map` požádá o kompaktní balíček JSON v příslušném jazyce a odešle jej zpět do hlavního vlákna

### clipWrite

Importujte z `@webc.site/lynx/clip.js` a pomocí `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` zapište obsah schránky do hostitelského prostředí.

### scrollBind

Importujte z `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: nastaví směr posouvání `scroll-view` a skryje systémové posuvníky; naslouchá událostem `scroll` a `contentsizechanged` a synchronizuje polohu a průhlednost posuvníku; vrací `[sync, unmount]`.
