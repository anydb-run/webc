# Podstawowy materiał i tokeny projektowe dla płynnego szkła

Zapewnij ujednolicone dla całej witryny tokeny zmiennych wizualnych i układu w `:root` CSS oraz klasę `.Lg` półprzezroczystej, płynnej szklanej powierzchni, umożliwiającą nadpisywanie zmiennych przez hosta i jednym kliknięciem dostosowanie motywu oraz szerokości strony.

## Kluczowe punkty integracji

W punkcie wejściowym komponentu o szklanym wykończeniu zaimportuj `./ui/Lg/_.js`. Bezpośrednio dodaj klasę `Lg` do kontenera lub odwołaj się do poniższych zmiennych w stylach komponentu. Nadpisywanie motywu należy stosować w odpowiednim kontenerze; nie jest wymagana rejestracja funkcji zwrotnej JavaScript.

## Przykład użycia

```js
const panel = $div('Lg')
```

## Ikony uniwersalne

Użyj `mask-image`, aby odwołać się do `--ico-chevron` (strzałka załamana), `--ico-check` (znacznik wyboru) lub `--ico-clear` (okrągły symbol usunięcia), stosując `currentColor`, aby kolor dopasowywał się do koloru tekstu. Strzałka załamana domyślnie wskazuje w prawo. Ustawienie `scale var(--ico-forward-x) 1` oznacza ruch do przodu, a `scale var(--ico-back-x) 1` — powrót. Kierunek dostosowuje się do najbliższego kontenera z atrybutem `dir="rtl"` lub `dir="ltr"`.

## Wbudowane zmienne i style

- Tokeny kolorów: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Przejścia na powierzchniach i tekstura nagłówków: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` oraz centralnie zdefiniowane, wielokrotnie używane przejścia: `--bg-ctl` (szklana powierzchnia przycisków/selektorów), `--bg-err` (czerwony alertowy), `--bg-hint` (jasne zabarwienie kolorem motywicznym), `--bg-lift`/`--bg-lift-hot` (jasna podniesiona powierzchnia i stan najechania), `--bg-code` (tło kodu); komponenty odwołują się bezpośrednio do `var(--bg-*)`, bez osobnych przejść zapasowych
- Tokeny układu i rytmu: `--w-max` (maksymalna szerokość kontenera globalnego, domyślnie `1360px`), `--pad-x` (pulpit `24px` / mobilne `16px`), `--sp-sec` (odstęp nad nagłówkami sekcji `16px` / mobilne `14px`), `--nav-top` (przesunięcie górne przypiętego paska bocznego `68px`; w stanie zwiniętym `:root.NavHide` automatycznie przełącza się na `16px`)
- `.Lg` zapewnia półprzezroczyste szklane tło, cienkie obramowanie oraz podświetlenie u góry.
- `.LgPanel` zapewnia obramowanie, cień i ograniczenia rozmiaru względem viewportu dla panelu rozwijanego. `.LgOption` za pomocą układu Flex wyrównuje nazwę opcji i tekst pomocniczy w oddzielnych kolumnach.
- `.LgEllipsis` wyświetla wielokropek dla tekstu jednoliniowego, który przekracza dostępną szerokość. W zagnieżdżonym kontenerze Flex ustaw `min-width: 0` w nadrzędnym elemencie, który ma się zwijać.
