# Automatyczne dostosowanie rozmiaru czcionki

Wykorzystuje mierzenie na offscreen canvasie i łamanie wierszy metodą programowania dynamicznego, aby przy zerowym reflowie DOM automatycznie obliczyć najbardziej zbalansowany rozmiar czcionki dopasowany do szerokości kontenera.

## Kluczowe punkty integracji

Domyślnie eksportowane `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Zwraca `[sync, stop]`. Przy podaniu `prop` wartość zapisywana jest do wskazanej zmiennej CSS (np. `'--hero-size'`); gdy pominięte, bezpośrednio do `fontSize`.

Komponent oblicza wartości natychmiast po zamontowaniu i ponownie wykorzystuje `watchLayout` z `dom/resize.js`, nasłuchując jednocześnie `ResizeObserver`, `document.fonts.ready` oraz `loadingdone`; po zmianie tekstu lub języka wywoływany jest `sync()` w celu odświeżenia. Aktualizacja jest pomijana, gdy treść jest pusta lub szerokość kontenera wynosi `0`. Wywołanie `stop()` rozłącza nasłuchiwanie i usuwa zapisane style wstawiane inline lub zmienne.

Czysty moduł algorytmiczny `ui/textFit/fit.js` nie zależy od DOM — można go importować samodzielnie i wykorzystywać w testach lub podczas budowania.

## Przykład użycia

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// ręczne wywołanie po zmianie treści
sync()
// sprzątanie przy odmontowaniu
stop()
```

## Parametry i zwracane wartości

- `el`: element tekstowy wymagający adaptacyjnego rozmiaru czcionki
- `min_size = 16`: minimalny rozmiar czcionki (px)
- `max_size = 26`: maksymalny rozmiar czcionki (px)
- `prop = ''`: docelowa nazwa zmiennej CSS; gdy pusta, zapis do `el.style.fontSize`
- `max_lines = 4`: dozwolona maksymalna liczba wierszy
- Zwraca `[sync, stop]`: funkcja ręcznego przeliczania oraz idempotentna funkcja czyszczenia
