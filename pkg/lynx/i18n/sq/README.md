# @webc.site/lynx

Libër i inkapsulimit të Element PAPI bazë të [Lynx](https://lynxjs.org/) dhe i urimit gjuhësh të shumta në dy tërheqe, pa React.

Ofron primitivat e nyjeve me nënshkrime të përputhura me [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), duke lejuar që kodi i të njëjtës komponente të kompilohet drejt në `main.lynx.bundle` pa shtresë ekzecuese të kornizës.

## Përdorimi

Demonstrimi nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Vendos pamjen e numëruesit multiplatformë te nyja rrëqe e faqes Lynx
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

Te ngritja e terheqjes kryesore dhe asë në sfond mund të lidhen përkatësisht `mtsI18nBind`, `btsI18nBind` dhe `eventDispatch` për të përfunduar renderimin dhe marrjen me kërkim:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfasi

### Primitivat e nyjeve dhe ngjarjeve

Hyrja e paracaktuar eksporton një koleksion primitivash me nënshkrime të përputhura me anën Web:

- Krijimi i nyjeve: `$new`, `$div`, `$b`, `$span`, `$a` (mapihen te `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) dhe `$root()`
- Përditësimi i nyjeve: `$txt(el, text)` (mirëmban `__CreateText` dhe `__CreateRawText` përmes `WeakMap` dhe i bashkon në rifreskim mikro-dashk), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mekanizmi i ngjarjeve: `$on(el, evt, fn)` multiplexon `__AddEvent` bazuar në token dhe koleksionin e kthimeve (magon `click` në `tap`); `eventDispatch(token, evt_data)` transferohet nga hyrja globale për të aktivizuar kthimet e regjistruara.
- Kompatibiliteti i vendit bosh: `$esc()` kthen funksion shkëputjeje me operacion bosh, duke lejuar thirrje pa kushte nga logjika e biznesit.

### Cikli i jetës i faqes dhe rifresimi

Importuar nga `@webc.site/lynx/page.js`:

- `pageInit(page)`: regjistron nyrrën rrëqe `PAGE` të faqes dhe identifikuesin `__GetElementUniqueID`
- `renderFlagSet(flag)`: shënon nëse qen në fazën e renderimit sinkron të koadros së parë, gjatë së cilës nuk shtohet rifreskim shtesë mikro-dashk në radhë
- `flushSchedule()` / `flushNow()`: bashkon ndryshime të shumta të primitiveve DOM përmes mikro-dashk, duke thirrur bashkërisht `__FlushElementTree`

### Urimi i paketave gjuhesore në dy tërheqe

Importuar nga `@webc.site/lynx/bridge.js` (emrat e konstanteve `MSG_I18N_LOAD`, `MSG_I18N_DATA` të përcaktuara në `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: dëgjon `webc:i18n:data` në terheqjen kryesore, shkruan në keshin e kohës së egzekutimit kur merr paketën gjuhësore dhe aktivizon rifreskimin e faqes
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: dëgjon `webc:i18n:load` në terheqjen e sfondit, kërkon paketën kompakte JSON për gjuhën përkatëse sipas `lang_map` dhe e kthen te terheqja kryesore

### clipWrite

Importuar nga `@webc.site/lynx/clip.js`, shkruan përmbajtjen e clipboard-it te mbajtësi përmes `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importuar nga `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: përcakton drejtimin e rrëshqitjes së `scroll-view` dhe fsheh shiritin rrëshqitës sistematik, dëgjon ngjarjet `scroll` dhe `contentsizechanged` për të sinkronizuar pozicionin dhe transparentencën e shiritit, kthen `[sync, unmount]`.
