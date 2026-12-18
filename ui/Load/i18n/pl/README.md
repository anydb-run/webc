# Czysta animacja ładowania CSS

Lekki komponent pierścieniowej animacji ładowania w czystym CSS oparty na tokenach projektowych `Lg`; domyślnie stosuje stonowaną, neutralną skalę szarości (można ją nadpisać przez `--c-load`), automatycznie dostosowuje się do ustawień ograniczania animacji i nie eksportuje żadnego kodu JS w czasie wykonania.

## Przykład użycia

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Opis klas stylów

- `.Load`: domyślny wskaźnik ładowania w postaci pierścienia `24x24px`
- `.Load.Sm`: kompaktowy wskaźnik `16x16px` do umieszczenia w linii lub w przycisku
- `.Load.Big`: wyraźny wskaźnik ładowania `36x36px`
- `.LoadBox`: wyśrodkowany kontener zastępczy (domyślna minimalna wysokość `120px`), często używany jako miejsce zastępcze przed zamontowaniem treści asynchronicznej
