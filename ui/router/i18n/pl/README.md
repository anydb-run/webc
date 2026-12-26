# Routing klienta i przełączanie stron

Zainicjuj routing za pomocą czterech wymaganych funkcji. Po skonfigurowaniu opcjonalnych zachowań wywołaj `mount(main)`, aby powiązać główny kontener i rozpocząć przechwytywanie linków wewnątrz witryny.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Cztery wymagane funkcje

- `routeParse(pathname, hash)` zwraca `[lang, out, hash, canonicalPath?]`, czyli odpowiednio język, identyfikator strony, kotwicę oraz ścieżkę kanoniczną.
- `pageLoad(lang, out, signal)` pobiera dane strony i zwraca `[RT_OK, page_li, side_li?]`. W przypadku braku strony zwraca `[RT_NOT_FOUND, page_li]`, a w przypadku błędu sieciowego `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` ładuje moduł widoku; `is_nf` określa, czy jest to strona 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` montuje widok i może zwrócić funkcję odinstalowującą bieżącą stronę.

## Opcjonalne zachowania

- `setKeepScroll(['ui/index'])` określa listę identyfikatorów stron, dla których należy zapamiętać pozycję przewijania. Po opuszczeniu strony pozycja jest zapisywana na podstawie ścieżki i parametrów zapytania; w przypadku zwykłych linków zostaje przywrócona zaraz po zamontowaniu widoku po powrocie. W przypadku linków z kotwicą priorytet ma przejście do docelowego miejsca, a nawigacja za pomocą przycisków wstecz i naprzód nadal przywraca pozycję z momentu opuszczenia strony.
- `setSkip(prefix_li)` ustawia prefiksy ścieżek, które mają być pomijane. `setHashRoute(true)` służy do routingu kotwic w trybie offline. `setCache(false)` oraz `setPrefetch(false)` odpowiednio wyłączają buforowanie stron i wstępne ładowanie podczas najechania.
- `setOnStart(fn)` wykonuje `fn(url)` przed żądaniem; funkcja ta może zwrócić wskaźnik zatrzymania ładowania. `setInitialCleanup(fn)` określa logikę odinstalowywania strony początkowej.
- `setOnSwap(fn)` wykonuje `fn(page_li, side_li, route_li, is_nf, signal)` przed podmianą widoku. `setOnDone(fn)` wykonuje `fn(url, canonicalPath, hash, is_nf)` po zakończeniu. `setOnError(fn)` przyjmuje `fn(url, err)`.

## Operacje na stronach

`go(url, force?)` inicjuje nawigację; `curState()` odczytuje bieżącą pozycję, a `cacheClear()` czyści bufor. Przed wyjściem z aplikacji wywołaj `unmount()`, aby przerwać oczekujące żądania, usunąć nasłuchiwacze i odinstalować bieżącą stronę.
