# Grunnmateriale og designtoken for flytande glas

Tilfører `:root`-CSS-variablar for visuell stil og oppsett, uniformt over heile nettstaden, samt `.Lg`-klassen for halvtransparent flytande glas-overflate. Støttar at verten overskriv variablar for å tilpasse tema og sidebreidd med eitt grep.

## Viktige punkt ved integrering

Importer `./ui/Lg/_.js` ved inngangen til komponentar som brukar glasmateriale. Legg på klassen `Lg` direkte på behaldaren, eller henvis til variablane nedanfor i komponentstilen. Temaoverskriving skal plasserast på den aktuelle behaldaren; ein treng ikkje registrere JavaScript-returkall.

## Brukarsempel

```js
const panel = $div('Lg')
```

## Generelle ikon

Bruk `mask-image` til å vise til `--ico-chevron` (faldpil), `--ico-check` (hake) eller `--ico-clear` (rundt sletteikon), og bruk `currentColor` slik at ikonet følgjer tekstfargen. Faldpila peikar mot høgre som standard. Å setje `scale var(--ico-forward-x) 1` viser framover, medan å setje `scale var(--ico-back-x) 1` viser tilbake. Retninga følgjer den nærmaste behaldaren med `dir="rtl"` eller `dir="ltr"`.

## Innbygde variablar og stilartar

- Fargevariablar: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overflategradiente og titteltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, samt dei samordna gjenbruksgradiente `--bg-ctl` (glasoverflate for knappar/veljarar), `--bg-err` (advarselraud), `--bg-hint` (svakt temafarget), `--bg-lift`/`--bg-lift-hot` (lys løfta overflate og hover) og `--bg-code` (kodebakgrunn); komponentane refererer direkte til `var(--bg-*)` og skriv ikkje lenger kvar sin fallback-gradient
- Brikke- og rytmetoknar: `--w-max` (maksimal breidd på heilskapleg container, standard `1360px`), `--pad-x` (skrivebord `24px` / mobil `16px`), `--sp-sec` (øvre margin for kapitteltitlar `16px` / mobil `14px`), `--nav-top` (øvre forskyving for fastlåst sidemeny `68px`; ved `:root.NavHide` i inndragen tilstand blir han automatisk bytta til `16px`)
- `.Lg` gir ein halvtransparent matt glasbakgrunn, ei tynn kant og ein hegl øvst.
- `.LgPanel` gir kantar, skugge og storleiksavgrensingar for nedtrekkslagret. `.LgOption` brukar Flex til å stille opp alternativets namn og hjelpeteksten i kvar sin kolonne.
- `.LgEllipsis` viser einrekkja tekst som overskrider tilgjengeleg breidde med fleirpunkt. Når elementet er plassert i ein fletta Flex-behaldar, set `min-width: 0` på overordna elementet som skal kunne krympast.
