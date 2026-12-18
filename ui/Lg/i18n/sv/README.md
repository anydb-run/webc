# Grundläggande material och design-tokens för flytande glas

Tillhandahåller enhetliga `:root`-CSS-tokens för visuell utformning och layout på hela webbplatsen samt ytklassen `.Lg` för halvtransparent flytande glas, med stöd för att värdsystemet skriver över variabler för att anpassa tema och sidbredd med ett klick.

## Användningsexempel

```js
const panel = $div('Lg')
```

## Inbyggda variabler och stilar

- Färgtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Ytans övergångar och titlarnas textur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` samt de enhetligt definierade återanvändbara gradienterna `--bg-ctl` (glasliknande yta för knappar/väljare), `--bg-err` (varningsröd), `--bg-hint` (svag nyans av primärfärgen), `--bg-lift`/`--bg-lift-hot` (ljus upphöjd yta och hovringstillstånd) samt `--bg-code` (kodbakgrund); komponenterna refererar direkt till `var(--bg-*)` och skriver inte längre egna fallback-gradienter
- Layout- och rytmtokens: `--w-max` (global maximal behållarbredd, standard `1360px`), `--pad-x` (skrivbord `24px` / mobil `16px`), `--sp-sec` (övre marginal för avsnittstitlar `16px` / mobil `14px`), `--nav-top` (övre offset för fäst sidopanel `68px`, växlar automatiskt till `16px` i ihopfälld läge via `:root.NavHide`)
- Stilklassen `.Lg`: halvtransparent matt glasbakgrund, tunn ram och ljus inre highlight överst
