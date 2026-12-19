# Czysta animacja ładowania CSS

Wystarczy samodzielnie zaimportować `Load`, aby wyświetlić animację ładowania w formie pierścienia. Jeśli na stronie zaimportowano już `Lg`, komponent przejmie jego schemat kolorów i szklane tło; kolor pierścienia można też ustawić przez `--c-load`. Komponent automatycznie dostosowuje się do systemowego ustawienia ograniczania efektów dynamicznych; nie ma eksportu w runtime JS.

## Kluczowe punkty integracji

Umieść węzeł `Load` w obszarze oczekiwania. Przy rozpoczęciu żądania ustaw w kontenerze atrybut `aria-busy`, a po jego zakończeniu usuń wskaźnik i przywróć poprzedni stan. W przycisku użyj `Load Sm`, jednocześnie ustawiając natywny atrybut `disabled` — to wywołujący decyduje, kiedy go przywrócić.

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
- `.LoadBox` wyśrodkowuje animację ładowania w obszarze zawartości; domyślna minimalna wysokość wynosi `120px`.
- `.LoadBox.LoadFloat` wyświetla animację ładowania na środku widoku — jest przydatna w etapie, gdy kod okna modalnego nie został jeszcze pobrany, a na stronie nie ma jeszcze kontenera na to okno. Nie blokuje kliknięć.
