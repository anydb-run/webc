# Komponent strony błędu 404

Wyśrodkowany komunikat 404 z interaktywnym komponentem małego ducha z ciekłego szkła, obejmującym śledzenie wzrokiem, strzelanie gniewnym laserem oraz easter egg w postaci eksplozji i odrodzenia po kliknięciu. Obsługuje natychmiastową zmianę docelowego adresu i języka za pomocą `setHref` oraz `$i18n`.

## Kluczowe punkty integracji

W przypadku statycznej witryny wystarczy przekazać adres strony głównej. Gdy aplikacja jednokartkowa (SPA) wymaga przejęcia obsługi nawigacji wstecz, należy dostarczyć `onHome(href, event)`. Po zmianie języka wywołaj `setHref(next)`; wywołanie zwrotne przyjmie nowy adres. Przed opuszczeniem strony błędu wywołaj `unmount()`.

## Przykład użycia

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametry i wartość zwracana

- `dom`: element-kontener, do którego zostanie zamontowany komponent
- `home_href`: adres linku do strony głównej, domyślnie `'/'`
- `onHome(href, event)`: opcjonalna funkcja zwrotna przechwytująca kliknięcie przycisku powrotu (często używana do przekierowań PJAX)
- Wartość zwracana `[setHref, unmount]`: `setHref(next_href)` aktualizuje link przycisku powrotu, a `unmount()` zatrzymuje pętlę animacji, usuwa warstwy lasera i canvas oraz niszczy komponent
