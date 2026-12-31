# Wygląd odznak liczników i pigułek statusu

Czysto stylizowana, półprzezroczysta szklana odznaka w kształcie pigułki (`.Badge`), łącząca delikatnie barwione tło, cienki obrys i subtelny połysk górny; domyślnie wykorzystuje typografię o stałej szerokości cyfr `11px`; zawiera wbudowane warianty semantyczne: neutralny, główny, sukces, ostrzeżenie i błąd.

## Kluczowe punkty integracji

Po zaimportowaniu stylów wystarczy dodać `Badge` do węzła licznikowego. Podczas aktualizacji liczby należy bezpośrednio zmienić tekst, a przy zmianie stanu – zamienić klasy, takie jak `Ok` czy `Err`; nie jest wymagana inicjalizacja ani subskrypcja. Wyrażając stan za pomocą koloru, należy jednocześnie zachować opis tekstowy.

## Przykłady użycia

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Opis klas stylizujących

- `.Badge`: podstawowa szklana odznaka licznika w kształcie pigułki (wysokość `20px`, rozmiar czcionki `11px`), z włączoną stałą szerokością cyfr `tabular-nums`
- `.Badge.Main`: etykieta z delikatnie barwionym tłem i obrysem w kolorze głównym
- `.Badge.Ok`: etykieta z delikatnie barwionym tłem i obrysem w kolorze zielonym
- `.Badge.Warn`: etykieta z delikatnie barwionym tłem i obrysem w kolorze bursztynowym
- `.Badge.Err`: etykieta z delikatnie barwionym tłem i obrysem w kolorze czerwonym
