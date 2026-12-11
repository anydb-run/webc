# Podstawowy materiał i tokeny projektowe dla płynnego szkła

Zapewnij ujednolicone dla całej witryny tokeny zmiennych wizualnych i układu w `:root` CSS oraz klasę `.Lg` półprzezroczystej, płynnej szklanej powierzchni, umożliwiającą nadpisywanie zmiennych przez hosta i jednym kliknięciem dostosowanie motywu oraz szerokości strony.

## Przykład użycia

```js
const panel = $div('Lg')
```

## Wbudowane zmienne i style

- Tokeny kolorów: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradienty powierzchni i tekstura nagłówków: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokeny układu i rytmu: `--w-max` (globalna maksymalna szerokość kontenera, domyślnie `1360px`), `--inset-x` (kompensacja optycznego wewnętrznego marginesu kapsułek/paska bocznego, `21px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (odstęp nad tytułem sekcji, `16px` / mobile `14px`), `--nav-top` (przesunięcie górne przypiętego paska bocznego, `68px`; w stanie zwiniętym `:root.NavHide` automatycznie przełącza się na `16px`)
- Klasa stylów `.Lg`: półprzezroczyste tło z efektem matowego szkła, cienka ramka oraz górne podświetlenie wewnętrzne
