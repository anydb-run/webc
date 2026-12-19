# Grundlæggende materiale og designtokens for flydende glas

Tilbyd et samlet sæt visuelle og layoutmæssige CSS-variabeltokens i `:root` for hele sitet samt klassen `.Lg` til en halvtransparent overflade i flydende glas, som understøtter, at værten kan overskrive variablerne for nemt at tilpasse tema og sidebredde.

## Adgangspunkter

Importér `./ui/Lg/_.js` i komponentindgangen, hvor glasmaterialen anvendes. Tilføj klassen `Lg` direkte til beholderen, eller referér til følgende variabler i komponentens stil. Temaoverskrivninger placeres på den relevante beholder; der er ikke behov for at registrere JavaScript-callbacks.

## Brugseksempel

```js
const panel = $div('Lg')
```

## Generelle ikoner

Brug `mask-image` til at referere til `--ico-chevron` (vinkelpil), `--ico-check` (flueben) eller `--ico-clear` (cirkulær fjernelse), og brug `currentColor` til at følge tekstfarven. Vinkelpilen peger som standard mod højre. Angiv `scale var(--ico-forward-x) 1` for fremadbevægelse og `scale var(--ico-back-x) 1` for tilbagetog. Retningen følger den nærmeste beholder med `dir="rtl"` eller `dir="ltr"`.

## Indbyggede variabler og stilarter

- Farvetokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overfladegradienter og titeltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` samt de fælles definerede, genbrugelige gradienter `--bg-ctl` (glasoverflade til knapper/vælgere), `--bg-err` (advarselrød), `--bg-hint` (svag nuance af primærfarven), `--bg-lift`/`--bg-lift-hot` (lys løftet overflade og hover-tilstand) og `--bg-code` (kodebaggrund); komponenter henviser direkte via `var(--bg-*)` uden at hver især skriver sin egen fallback-gradient
- Layout- og rytmeværdier: `--w-max` (global maksimal beholderbredde, standard `1360px`), `--pad-x` (24px på desktop / 16px på mobil), `--sp-sec` (øvre margen til kapiteltitler `16px` / `14px` på mobil) og `--nav-top` (offset fra toppen for fastgjort sidelængepanel `68px`, skifter automatisk til `16px` i foldet tilstand med `:root.NavHide`)
- `.Lg` giver en halvgennemsigtig glasbaggrund, en tynd kant og en lysstribe øverst.
- `.LgPanel` giver en faldmenu en kant, skygge og begrænsninger for visningsområdets størrelse. `.LgOption` bruger Flex til at justere optionsnavnet og supplerende tekst i separate kolonner.
- `.LgEllipsis` viser tekst i én linje, der overskrider den tilgængelige bredde, som et ellipsetegn. Når elementet placeres i en indlejret Flex-beholder, skal den forælder, der skal komprimeres, have `min-width: 0` angivet.
