# Grunnleggende materialer og designtokens for flytende glass

Tilbyr enhetlige visuelle og layout-variabeltokens i `:root` for hele nettstedet, samt `.Lg`-klassen for halvtransparent flytende glassoverflate. Støtter at verten overskriver variablene for å tilpasse tema og sidebredde med ett klikk.

## Viktige punkter for integrering

Importer `./ui/Lg/_.js` ved inngangen til komponenter som bruker glassmateriale. Legg klassen `Lg` direkte på beholderen, eller referer til følgende variabler i komponentens stil. Tematilpasninger plasseres på den aktuelle beholderen; det er ikke nødvendig å registrere JavaScript-kallbacker.

## Bruksempel

```js
const panel = $div('Lg')
```

## Generelle ikoner

Bruk `mask-image` til å referere til `--ico-chevron` (bøyde pil), `--ico-check` (hake) eller `--ico-clear` (rundt sletteikon), og bruk `currentColor` slik at ikonet følger tekstfargen. Den bøidede pila peker mot høyre som standard. Å angi `scale var(--ico-forward-x) 1` betyr fremover, mens `scale var(--ico-back-x) 1` betyr tilbake. Retningen følger den nærmeste beholderen med `dir="rtl"` eller `dir="ltr"`.

## Innebygde variabler og stiler

- Fargetokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overflategraderinger og titteltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, samt de sentralt definerte gjenbruksgraderingene `--bg-ctl` (glassoverflate for knapper/velgere), `--bg-err` (advarselrød), `--bg-hint` (myk tone av tema-fargen), `--bg-lift`/`--bg-lift-hot` (lys løftet overflate og hover) og `--bg-code` (kodebakgrunn); komponentene henter dem direkte med `var(--bg-*)` og trenger ikke lenger hver sin fallback-gradering
- Layout- og rytmetokens: `--w-max` (global maksimal beholderbredde, standard `1360px`), `--pad-x` (`24px` på skrivebord / `16px` på mobil), `--sp-sec` (øvre avstand for seksjonstittler `16px` / `14px` på mobil), `--nav-top` (øvre forskyvning for den festede sidepanelet `68px`, skifter automatisk til `16px` i inndratt tilstand med `:root.NavHide`)
- `.Lg` gir en halvtransparent bakgrunn i frostet glass, en tynn kantlinje og en lys glans øverst.
- `.LgPanel` gir kantlinje, skygge og visningsvindusbegrensning for nedtrekk-flytelag. `.LgOption` bruker Flex til å justere alternativnavn og hjelpetekst i separate kolonner.
- `.LgEllipsis` viser tekst på én linje som overskrider den tilgjengelige bredden som ellipser. Når elementet plasseres i en nested Flex-beholder, må du angi `min-width: 0` på foreldreetelementet som skal trekkes sammen.
