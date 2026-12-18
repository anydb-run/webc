# Osnovni materijal i dizajnerski tokeni tekućeg stakla

Osigurava ujednačene `:root` CSS varijable vizualnih i layoutnih tokena za cijelu stranicu, kao i klasu `.Lg` za poluprozirnu tečnu staklenu površinu; podržava predefiniranje varijabli u hostu radi prilagodbe teme i širine stranice jednim klikom.

## Primjer uporabe

```js
const panel = $div('Lg')
```

## Ugrađene varijable i stilovi

- Bojni tokeni: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Površinski prijelazi i tekstura naslova: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, te unificirani višekratno upotrebljivi prijelazi `--bg-ctl` (staklena površina gumba/odabira), `--bg-err` (upozoravajuće crvena), `--bg-hint` (blago nijansirana tematska boja), `--bg-lift`/`--bg-lift-hot` (svijetla podignuta površina i stanje navođenja) i `--bg-code` (pozadina koda); komponente ih izravno pozivaju putem `var(--bg-*)` i više ne definiraju vlastite rezervne prijelaze
- Tokeni rasporeda i ritma: `--w-max` (ukupna maksimalna širina kontejnera, zadano `1360px`), `--pad-x` (`24px` na stolnim uređajima / `16px` na mobilnim uređajima), `--sp-sec` (gornji razmak od naslova poglavlja `16px` / `14px` na mobilnim uređajima) i `--nav-top` (pomak vrha prianjajuće bočne trake `68px`, koji se u stanju minimiziranja `:root.NavHide` automatski mijenja na `16px`)
- Stilska klasa `.Lg`: poluprozirna pozadina maturanog stakla, tanki rubovi i gornja unutarnja istaknuta linija
