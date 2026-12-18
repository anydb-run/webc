# Grunnmateriale og designtoken for flytande glas

Tilfører `:root`-CSS-variablar for visuell stil og oppsett, uniformt over heile nettstaden, samt `.Lg`-klassen for halvtransparent flytande glas-overflate. Støttar at verten overskriv variablar for å tilpasse tema og sidebreidd med eitt grep.

## Brukarsempel

```js
const panel = $div('Lg')
```

## Innbygde variablar og stilartar

- Fargevariablar: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overflategradiente og titteltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, samt dei samordna gjenbruksgradiente `--bg-ctl` (glasoverflate for knappar/veljarar), `--bg-err` (advarselraud), `--bg-hint` (svakt temafarget), `--bg-lift`/`--bg-lift-hot` (lys løfta overflate og hover) og `--bg-code` (kodebakgrunn); komponentane refererer direkte til `var(--bg-*)` og skriv ikkje lenger kvar sin fallback-gradient
- Brikke- og rytmetoknar: `--w-max` (maksimal breidd på heilskapleg container, standard `1360px`), `--pad-x` (skrivebord `24px` / mobil `16px`), `--sp-sec` (øvre margin for kapitteltitlar `16px` / mobil `14px`), `--nav-top` (øvre forskyving for fastlåst sidemeny `68px`; ved `:root.NavHide` i inndragen tilstand blir han automatisk bytta til `16px`)
- Stilart `.Lg`: halvtransparent matt glasbakgrunn, smal kant og ein lys stripe øvst
