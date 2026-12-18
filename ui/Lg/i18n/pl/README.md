# Podstawowy materiał i tokeny projektowe dla płynnego szkła

Zapewnij ujednolicone dla całej witryny tokeny zmiennych wizualnych i układu w `:root` CSS oraz klasę `.Lg` półprzezroczystej, płynnej szklanej powierzchni, umożliwiającą nadpisywanie zmiennych przez hosta i jednym kliknięciem dostosowanie motywu oraz szerokości strony.

## Przykład użycia

```js
const panel = $div('Lg')
```

## Wbudowane zmienne i style

- Tokeny kolorów: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Przejścia na powierzchniach i tekstura nagłówków: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` oraz centralnie zdefiniowane, wielokrotnie używane przejścia: `--bg-ctl` (szklana powierzchnia przycisków/selektorów), `--bg-err` (czerwony alertowy), `--bg-hint` (jasne zabarwienie kolorem motywicznym), `--bg-lift`/`--bg-lift-hot` (jasna podniesiona powierzchnia i stan najechania), `--bg-code` (tło kodu); komponenty odwołują się bezpośrednio do `var(--bg-*)`, bez osobnych przejść zapasowych
- Tokeny układu i rytmu: `--w-max` (maksymalna szerokość kontenera globalnego, domyślnie `1360px`), `--pad-x` (pulpit `24px` / mobilne `16px`), `--sp-sec` (odstęp nad nagłówkami sekcji `16px` / mobilne `14px`), `--nav-top` (przesunięcie górne przypiętego paska bocznego `68px`; w stanie zwiniętym `:root.NavHide` automatycznie przełącza się na `16px`)
- Klasa stylów `.Lg`: półprzezroczyste tło z efektem matowego szkła, cienka ramka oraz górne podświetlenie wewnętrzne
