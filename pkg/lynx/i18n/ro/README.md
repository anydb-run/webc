# @webc.site/lynx

Encapsulare a PAPI-ului de Element de nivel inferior pentru [Lynx](https://lynxjs.org/) și podea de i18n dual-thread, fără React.

Furnează primitive de noduri cu semnături identice cu cele din [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), astfel încât același cod de componentă poate fi compilat direct în `main.lynx.bundle` fără strat de rulare al cadrului.

## Utilizare

Exemplul provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Montează vederea contorului multi-platform pe nodul rădăcină al paginii Lynx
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

La pornire, firul principal și firul de fundal pot conecta separat `mtsI18nBind`, `btsI18nBind` și `eventDispatch` pentru a realiza randarea și preluarea la cerere:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfață

### Primitiv de noduri și de evenimente

Punctul de intrare implicit exportă un set de primitive cu semnături identice cu cele de pe partea web:

- Creare de noduri: `$new`, `$div`, `$b`, `$span`, `$a` (mapate la `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) și `$root()`
- Actualizare de noduri: `$txt(el, text)` (intern, menține `__CreateText` și `__CreateRawText` printr-o `WeakMap` și le agregă într-o actualizare de microtask), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mecanism de evenimente: `$on(el, evt, fn)` multiplexează `__AddEvent` pe baza unui jeton și a unui set de callback-uri (mapând `click` la `tap`); `eventDispatch(token, evt_data)` trimite din punctul de intrare global și declanșează callback-urile înregistrate
- Compatibilitate placeholder: `$esc()` returnează o funcție de decuplare no-op, permițând apeluri necondiționate în codul de afaceri

### Ciclul de viață al paginii și actualizarea

Importat din `@webc.site/lynx/page.js`:

- `pageInit(page)`: înregistrează nodul rădăcină al paginii `PAGE` și identificatorul `__GetElementUniqueID`
- `renderFlagSet(flag)`: marchează dacă se află în faza de randare sincronă a primului cadru, în timpul căruia nu se adaugă suplimentar actualizări de microtask în coadă
- `flushSchedule()` / `flushNow()`: combină mai multe modificări de primitive DOM printr-un microtask, apelând uniform `__FlushElementTree`

### Pod de pachete de limbaje pe două fire

Importat din `@webc.site/lynx/bridge.js` (numele de constante `MSG_I18N_LOAD`, `MSG_I18N_DATA` sunt definite în `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: pe firul principal, ascultă `webc:i18n:data`; la primirea pachetului de limbă, scrie în memoria cache de runtime și declanșează o actualizare a paginii
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: pe firul de fundal, ascultă `webc:i18n:load`; conform `lang_map`, solicită pachetul JSON compact pentru limba corespunzătoare și îl trimite înapoi firului principal

### clipWrite

Importat din `@webc.site/lynx/clip.js`, scrie conținutul în clipboard către gazdă prin `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importat din `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: setează direcția de derulare a `scroll-view` și ascunde barele de derulare de sistem, ascultă evenimentele `scroll` și `contentsizechanged` pentru a sincroniza poziția și transparența glisorului, returnează `[sync, unmount]`.
