# Modalne okno wyskakujące (obsługuje maskę, przycisk zamknięcia i zamykanie klawiszem Esc)

Przezroczysta warstwa modalna do wyśrodkowania, obsługująca niestandardową zawartość karty i funkcję zwrotną zamknięcia.

## Przykład użycia

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Treść podpowiedzi')
  $add(card, title)
  return () => {}
})
```

## Opis parametrów

- render(card, boxClose): montuje zawartość wyskakującego okna i zwraca domknięcie do czyszczenia
- dom: kontener docelowy do montowania, domyślnie używany jest `$root()`
- `cls`: Dodatkowa nazwa klasy dołączana do węzła głównego `.Box` (np. `Wide` dla szerokiego okna wyskakującego)
- `onClose`: Funkcja zwrotna powiadamiająca po zamknięciu wyskakującego okna
- `closable`: czy pozwala na zamknięcie za pomocą maski, przycisku w prawym górnym rogu oraz klawisza `Esc`, domyślnie `true`
