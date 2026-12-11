# Osnovni materijal i dizajnerski tokeni tekućeg stakla

Osigurava ujednačene `:root` CSS varijable vizualnih i layoutnih tokena za cijelu stranicu, kao i klasu `.Lg` za poluprozirnu tečnu staklenu površinu; podržava predefiniranje varijabli u hostu radi prilagodbe teme i širine stranice jednim klikom.

## Primjer uporabe

```js
const panel = $div('Lg')
```

## Ugrađene varijable i stilovi

- Bojni tokeni: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradijenti površina i tekstura naslova: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Layoutni i ritmički tokeni: `--w-max` (globalna maksimalna širina kontejnera, zadano `1360px`), `--inset-x` (optička kompenzacija unutarnjeg razmaka za kapsulu/bočnu traku, `21px`), `--pad-x` (stolno `24px` / mobilno `16px`), `--sp-sec` (gornji razmak naslova poglavlja, `16px` / mobilno `14px`), `--nav-top` (pomak vrha pričvršćene bočne trake, `68px`; u skrivenom stanju `:root.NavHide` automatski se mijenja na `16px`)
- Stilska klasa `.Lg`: poluprozirna pozadina maturanog stakla, tanki rubovi i gornja unutarnja istaknuta linija
