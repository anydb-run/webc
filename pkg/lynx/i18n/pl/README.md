# @webc.site/lynx

Podstawowa implementacja Element PAPI oraz wielojęzycznej biblioteki mostkowej działającej w dwóch wątkach dla [Lynx](https://lynxjs.org/), bez zależności od Reacta.

Zapewnij prymitywy węzłów o sygnaturze zgodnej z [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), aby ten sam kod komponentów można było bezpośrednio skompilować do `main.lynx.bundle` bez warstwy wykonawczej frameworka.

## Użycie

Demonstracja pochodzi z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// 1. Zamontuj widok licznika wieloplatformowego w węźle głównym strony Lynx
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

Główny wątek i wątki tła mogą zostać odpowiednio podłączone do `mtsI18nBind`, `btsI18nBind` oraz `eventDispatch` podczas uruchamiania w celu zakończenia renderowania i pobierania danych na żądanie:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfejs

### Node'y i zdarzenia: prymitywy

Domyślny punkt wejścia eksportuje zbiór prymitywów zgodny z sygnaturą strony internetowej:

- Tworzenie węzłów: `$new`, `$div`, `$b`, `$span`, `$a` (mapowane na `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) oraz `$root()`
- Aktualizacja węzłów: `$txt(el, text)` (wewnętrznie za pomocą `WeakMap` zarządza `__CreateText` i `__CreateRawText`, a następnie scalania w celu odświeżenia w ramach mikrozadań), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mechanizm zdarzeń: `$on(el, evt, fn)` wykorzystuje tokeny i kolekcje funkcji zwrotnych do multipleksowania `__AddEvent` (mapując `click` na `tap`); `eventDispatch(token, evt_data)` przekazuje wywołania z globalnego punktu wejścia do zarejestrowanych funkcji zwrotnych
- Zapewnienie kompatybilności z miejscami zastępczymi: `$esc()` zwraca funkcję rozłączającą bez operacji, co umożliwia bezwarunkowe wywoływanie jej w logice biznesowej

### Cykl życia strony i odświeżanie

Import z `@webc.site/lynx/page.js`:

- `pageInit(page)`: rejestruje węzeł główny strony `PAGE` oraz identyfikator `__GetElementUniqueID`
- `renderFlagSet(flag)`: oznacza, czy strona znajduje się w fazie synchronicznego renderowania pierwszego klatki; w tym czasie nie kolejkowane są dodatkowe mikro-zadania odświeżające
- `flushSchedule()` / `flushNow()`: grupuje wielokrotne zmiany w prymitywach DOM w ramach mikro-zadania i jednokrotnie wywołuje `__FlushElementTree`

### Most między wątkami dla pakietów językowych

Import z `@webc.site/lynx/bridge.js` (nazwy stałych `MSG_I18N_LOAD` i `MSG_I18N_DATA` zdefiniowano w `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: nasłuchuje w wątku głównym zdarzenia `webc:i18n:data`; po otrzymaniu pakietu językowego zapisuje go w pamięci podręcznej czasu wykonania i uruchamia odświeżanie strony
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: nasłuchuje w wątku tła zdarzenia `webc:i18n:load`; na podstawie `lang_map` żąda skompakowanego pakietu JSON w odpowiednim języku i przesyła go z powrotem do wątku głównego

### clipWrite

Import z `@webc.site/lynx/clip.js`; za pomocą `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` zapisuje zawartość schowka w środowisku nadrzędnym.

### scrollBind

Import z `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: ustawia kierunek przewijania dla `scroll-view` i ukrywa systemowe paski przewijania; nasłuchuje zdarzeń `scroll` i `contentsizechanged`, aby synchronizować pozycję oraz przezroczystość suwaka; zwraca `[sync, unmount]`.
