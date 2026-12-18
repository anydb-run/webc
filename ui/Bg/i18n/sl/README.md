# Brezešavno svilnato ozadje platna z mehkim sijajem

Zagotavlja enotno svetlo sivo-bele svilnato ozadje z mehkim sijajem in osnovno ponastavitev postavitev za celotno spletno mesto; razred `.Bg` omogoča ponovno uporabo v samostojnih vsebnikih platna.

## Primer uporabe

```js
const canvas = $div('Bg')
```

## Opis sloga

- V `@layer base` enotno nastavite globalno brezserifsko spremenljivo pisavo `t`, gladko pomikanje in fino prilagoditev pisav za `html, :host`, da ne prepišete lokalne prioritete komponent
- Samodejno nastavite fiksno ozadje vpogleda `svg/bg.svg` in glavno črnilno barvo `var(--c-ink, #111)` za `html, body`
- Za `code, kbd, samp, pre` in orodni razred `.Mono` (vključno z `.Mono > input` / `.Mono > textarea`) enotno konfigurirajte pisavo z enakimi širinami znakov `c`, za elemente obrazcev pa vklopite `font-family: inherit`
- Stilski razred `.Bg` lahko neposredno uporabimo za polnjenje ozadja posameznih blokov
