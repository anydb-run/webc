# Grundläggande material och design-tokens för flytande glas

Tillhandahåller enhetliga `:root`-CSS-tokens för visuell utformning och layout på hela webbplatsen samt ytklassen `.Lg` för halvtransparent flytande glas, med stöd för att värdsystemet skriver över variabler för att anpassa tema och sidbredd med ett klick.

## Användningsexempel

```js
const panel = $div('Lg')
```

## Inbyggda variabler och stilar

- Färgtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Ytgradienter och rubrikkänsla: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokens för layout och rytm: `--w-max` (global maximal behållarbredd, standard `1360px`), `--inset-x` (optisk kompensation för inre marginal i kapslar/sidofält, `21px`), `--pad-x` (dator `24px` / mobil `16px`), `--sp-sec` (tomt utrymme ovanför avsnittsrubriker, `16px` / mobil `14px`), `--nav-top` (övre förskjutning för sticky-sidofältet, `68px`; växlar automatiskt till `16px` i ihopfällt läge med `:root.NavHide`)
- Stilklassen `.Lg`: halvtransparent matt glasbakgrund, tunn ram och ljus inre highlight överst
