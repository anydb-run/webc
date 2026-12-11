# Grunnmateriale og designtoken for flytande glas

Tilfører `:root`-CSS-variablar for visuell stil og oppsett, uniformt over heile nettstaden, samt `.Lg`-klassen for halvtransparent flytande glas-overflate. Støttar at verten overskriv variablar for å tilpasse tema og sidebreidd med eitt grep.

## Brukarsempel

```js
const panel = $div('Lg')
```

## Innbygde variablar og stilartar

- Fargevariablar: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overflategradientar og tittelbehandling: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Variablar for oppsett og rytme: `--w-max` (maksimal containerbreidd globalt, standard `1360px`), `--inset-x` (optisk indre-avstandskompensasjon for kapslar/sidepanel, `21px`), `--pad-x` (skrivebord `24px` / mobil `16px`), `--sp-sec` (øvre margin for seksjonstitlar, `16px` / mobil `14px`), `--nav-top` (overskyving øvst for fastlåst sidepanel, `68px`; skiftar automatisk til `16px` når `:root.NavHide` er i krummet tilstand)
- Stilart `.Lg`: halvtransparent matt glasbakgrunn, smal kant og ein lys stripe øvst
