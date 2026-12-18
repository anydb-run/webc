# Szkielet responsywnego dokumentu i układu wyrównującego stronę

Czysty responsywny system siatki, ponownie wykorzystujący tokeny układu `Lg` do zapewnienia ramki wyrównującej o maksymalnej szerokości `.PageW` oraz standardów układu dla dokumentu trójkolumnowego (`.DocGrid`) i prezentacji dwukolumnowej (`.Col2`).

## Przykłady użycia

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Opis klas stylów

- `.PageW`：ponownie wykorzystuje `--w-max` (domyślnie `1360px`) oraz `--pad-x`, utrzymując idealne wyrównanie poziome z `.Nav` (dodatkowe kompensacje ujemnym marginesem dla paska bocznego i podobnych elementów nie są już potrzebne)
- `.DocGrid`：Trzy kolumny wypełniają w całości `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), a na wąskich ekranach prawa kolumna `.Toc` jest automatycznie zwijana do pojedynczej kolumny
- `.DocGrid.NoSide`: dwukolumnowy układ bez lewej nawigacji
- `.DocGrid.NoToc`：Gdy brakuje prawego spisu treści, zwalnia prawą kolumnę, pozwalając obszarowi głównego tekstu wykorzystać pozostałą szerokość (możliwość łączenia z `.WideSide` i `.NoSide`)
- `.DocGrid.WideSide`：Poszerza lewą kolumnę (`--w-side-wide`, odpowiednia dla spisu treści w formie kart z osią czasu), poniżej `860px` zwija do pojedynczej kolumny
- `.Col2`: kontener dwukolumnowy o równych szerokościach (do użycia z podkolumnami `.Col`), poniżej `900px` zwijany do pojedynczej kolumny
