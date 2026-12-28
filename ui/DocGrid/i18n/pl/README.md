# Szkielet responsywnego dokumentu i układu wyrównującego stronę

Czysty responsywny system siatki, ponownie wykorzystujący tokeny układu `Lg` do zapewnienia ramki wyrównującej o maksymalnej szerokości `.PageW` oraz standardów układu dla dokumentu trójkolumnowego (`.DocGrid`) i prezentacji dwukolumnowej (`.Col2`).

## Kluczowe punkty integracji

W punkcie wejścia strony zaimportuj style, a następnie umieść istniejące węzły w kolejności: pasek boczny po lewej, treść główna, spis treści. Gdy brakuje spisu treści, dodaj do kontenera `NoToc`, a gdy brakuje paska bocznego — `NoSide`. Przełączanie między rozmiarami ekranu jest obsługiwane przez CSS, więc strona nie musi rejestrować nasłuchiwania na zmiany rozmiaru okna.

## Przykłady użycia

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Opis klas stylów

- `.PageW`：ponownie wykorzystuje `--w-max` (domyślnie `1360px`) oraz `--pad-x`, utrzymując idealne wyrównanie poziome z `.Nav` (dodatkowe kompensacje ujemnym marginesem dla paska bocznego i podobnych elementów nie są już potrzebne)
- `.DocGrid` sprawia, że treść główna zajmuje dostępną szerokość między dwoma paskami bocznymi. Maksymalna szerokość paska bocznego wynosi `236px`, a spisu treści `216px`; ograniczono je odpowiednio do `34%` i `24%` szerokości kontenera. Gdy szerokość obszaru roboczego nie przekracza `1100px`, prawy `.Toc` jest ukrywany, a gdy nie przekracza `760px`, układ zwija się do jednej kolumny.
- `.DocGrid.NoSide`: dwukolumnowy układ bez lewej nawigacji
- `.DocGrid.NoToc`：Gdy brakuje prawego spisu treści, zwalnia prawą kolumnę, pozwalając obszarowi głównego tekstu wykorzystać pozostałą szerokość (możliwość łączenia z `.WideSide` i `.NoSide`)
- `.DocGrid.WideSide` zwiększa maksymalną szerokość paska bocznego do `252px`, co jest odpowiednie dla kart z osią czasu. Gdy szerokość obszaru roboczego nie przekracza `1180px`, spis treści jest ukrywany, a gdy nie przekracza `860px`, układ zwija się do jednej kolumny.
- `.Col2` za pomocą Flex sprawia, że dwie podkolumny `.Col` mają taką samą szerokość. Gdy szerokość obszaru roboczego nie przekracza `900px`, obie kolumny układają się pionowo.
