# Gładkie jedwabne tło płótna z miękkim połyskiem

Zapewnia jednolite dla całej witryny jasnoszare jedwabne tło z miękkim połyskiem oraz podstawowy reset typografii; można je ponownie wykorzystać w osobnych kontenerach płótna za pomocą klasy `.Bg`.

## Kluczowe punkty integracji

W punkcie wejściowym aplikacji wystarczy jednokrotnie zaimportować `import './ui/Bg/_.js'`, aby zastosować reguły tła i czcionek na całej stronie. Do lokalnych kontenerów użyj klasy `Bg`. Brak callbacków montowania ani uchwytów odinstalowania.

## Przykład użycia

```js
const canvas = $div('Bg')
```

## Opis stylów

- W `@layer base` ujednoliconie ustaw globalną bezszeryfową czcionkę zmienną `t` dla `html, :host`, płynne przewijanie oraz drobne dostosowanie czcionki, aby nie nadpisywać lokalnej specyficzności komponentów
- Automatycznie ustaw stałe tło widoku `svg/bg.svg` oraz główny kolor atramentu `var(--c-ink, #111)` dla `html, body`
- Ujednoliconie skonfiguruj czcionkę o stałej szerokości `c` dla `code, kbd, samp, pre` oraz klasy pomocniczej `.Mono` (w tym `.Mono > input` / `.Mono > textarea`), a dla elementów formularza włącz `font-family: inherit`
- Klasa stylów `.Bg` może być bezpośrednio stosowana do wypełnienia tła w poszczególnych sekcjach
