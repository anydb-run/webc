# Grundlæggende materiale og designtokens for flydende glas

Tilbyd et samlet sæt visuelle og layoutmæssige CSS-variabeltokens i `:root` for hele sitet samt klassen `.Lg` til en halvtransparent overflade i flydende glas, som understøtter, at værten kan overskrive variablerne for nemt at tilpasse tema og sidebredde.

## Brugseksempel

```js
const panel = $div('Lg')
```

## Indbyggede variabler og stilarter

- Farvetokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overfladegraderinger og titeltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Layout- og rytmetokens: `--w-max` (global maksimal containerbredde, standard `1360px`), `--inset-x` (kompensation for optisk indvendig padding i kapsler/sidepanel, `21px`), `--pad-x` (skrivebord `24px` / mobil `16px`), `--sp-sec` (luft over kapiteloverskrifter, `16px` / mobil `14px`), `--nav-top` (topforskydning for fastgjort sidepanel, `68px`; i sammenklappet tilstand med `:root.NavHide` skiftes automatisk til `16px`)
- Stilklasse `.Lg`: Semigennemsigtig, sløret glasbaggrund, tynd kant og en indre højlysning i toppen
