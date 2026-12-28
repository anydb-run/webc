# Brezešavno svilnato ozadje platna z mehkim sijajem

Zagotavlja enotno svetlo sivo-bele svilnato ozadje z mehkim sijajem in osnovno ponastavitev postavitev za celotno spletno mesto; razred `.Bg` omogoča ponovno uporabo v samostojnih vsebnikih platna.

## Ključne točke priključitve

Na vhodni točki aplikacije enkrat uvozite `import './ui/Bg/_.js'`, da se uporabijo pravila za ozadje in pisave celotne strani. Za lokalne vsebnike uporabite razred `Bg`. Ni povratnih klicev za montažo niti ročajev za razpogon.

## Primer uporabe

```js
const canvas = $div('Bg')
```

## Opis sloga

- V `@layer base` enotno nastavite globalno brezserifsko spremenljivo pisavo `t`, gladko pomikanje in fino prilagoditev pisav za `html, :host`, da ne prepišete lokalne prioritete komponent
- Samodejno nastavite fiksno ozadje vpogleda `svg/bg.svg` in glavno črnilno barvo `var(--c-ink, #111)` za `html, body`
- Za `code, kbd, samp, pre` in orodni razred `.Mono` (vključno z `.Mono > input` / `.Mono > textarea`) enotno konfigurirajte pisavo z enakimi širinami znakov `c`, za elemente obrazcev pa vklopite `font-family: inherit`
- Stilski razred `.Bg` lahko neposredno uporabimo za polnjenje ozadja posameznih blokov
