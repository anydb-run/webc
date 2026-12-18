# Grundlæggende materiale og designtokens for flydende glas

Tilbyd et samlet sæt visuelle og layoutmæssige CSS-variabeltokens i `:root` for hele sitet samt klassen `.Lg` til en halvtransparent overflade i flydende glas, som understøtter, at værten kan overskrive variablerne for nemt at tilpasse tema og sidebredde.

## Brugseksempel

```js
const panel = $div('Lg')
```

## Indbyggede variabler og stilarter

- Farvetokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overfladegradienter og titeltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` samt de fælles definerede, genbrugelige gradienter `--bg-ctl` (glasoverflade til knapper/vælgere), `--bg-err` (advarselrød), `--bg-hint` (svag nuance af primærfarven), `--bg-lift`/`--bg-lift-hot` (lys løftet overflade og hover-tilstand) og `--bg-code` (kodebaggrund); komponenter henviser direkte via `var(--bg-*)` uden at hver især skriver sin egen fallback-gradient
- Layout- og rytmeværdier: `--w-max` (global maksimal beholderbredde, standard `1360px`), `--pad-x` (24px på desktop / 16px på mobil), `--sp-sec` (øvre margen til kapiteltitler `16px` / `14px` på mobil) og `--nav-top` (offset fra toppen for fastgjort sidelængepanel `68px`, skifter automatisk til `16px` i foldet tilstand med `:root.NavHide`)
- Stilklasse `.Lg`: Semigennemsigtig, sløret glasbaggrund, tynd kant og en indre højlysning i toppen
