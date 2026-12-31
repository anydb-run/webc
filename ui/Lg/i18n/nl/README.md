# Basis materiaal en ontwerptokens voor vloeibaar glas

Biedt voor de hele site uniforme `:root` CSS-tokens voor visuele en lay-outvariabelen, plus de `.Lg`-klasse voor een halftransparant liquid-glass-oppervlak, waarmee de host variabelen kan overschrijven om met één handeling het thema en de paginabreedte aan te passen.

## Toegangspunten

Importeer `./ui/Lg/_.js` bij de invoerpunten van componenten met glasmaterialen. Voeg de klasse `Lg` direct toe aan de container, of raadpleeg de volgende variabelen in de componentstijlen. Thema-overschrijvingen moeten op de betreffende container worden toegepast; JavaScript-callbacks hoeven niet te worden geregistreerd.

## Gebruiksvoorbeeld

```js
const panel = $div('Lg')
```

## Algemene iconen

Gebruik `mask-image` om `--ico-chevron` (gebroken pijl), `--ico-check` (vinkje) of `--ico-clear` (cirkelvormig wissen) te raadplegen, en gebruik `currentColor` om de tekstkleur te volgen. De gebroken pijl wijst standaard naar rechts. Stel `scale var(--ico-forward-x) 1` in voor vooruit, en `scale var(--ico-back-x) 1` voor terug. De richting volgt de dichtstbijzijnde container met `dir="rtl"` of `dir="ltr"`.

## Ingebouwde variabelen en stijlen

- Kleurtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oppervlakteverlopen en titeltextuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, en de centraal gedefinieerde herbruikbare verlopen `--bg-ctl` (glasoppervlak voor knoppen/selectors), `--bg-err` (waarschuwingsrood), `--bg-hint` (lichte tint van de themakleur), `--bg-lift`/`--bg-lift-hot` (licht verhoogd oppervlak en hover), `--bg-code` (codeachtergrond); componenten verwijzen rechtstreeks via `var(--bg-*)` en schrijven niet langer eigen fallback-verlopen
- Lay-out- en ritmetokens: `--w-max` (maximale containerbreedte, standaard `1360px`), `--pad-x` (desktop `24px` / mobiel `16px`), `--sp-sec` (bovenmarge sectie-titel `16px` / mobiel `14px`), `--nav-top` (bovenoffset van de vastgeplakte zijbalk `68px`; bij `:root.NavHide` in opgevouwen toestand automatisch omgeschakeld naar `16px`)
- `.Lg` biedt een halfdoorzichtige matglazen achtergrond, een dunne rand en een glans aan de bovenkant.
- `.LgPanel` biedt de rand, schaduw en beperkingen voor de viewportgrootte van een uitklapbaar zwevend paneel. `.LgOption` gebruikt Flex om de optionaalnaam en de aanvullende tekst naast elkaar uit te lijnen.
- `.LgEllipsis` toont tekst die de beschikbare breedte overschrijdt als weglatingstekens. Wanneer deze in een geneste Flex-container wordt geplaatst, moet de ouder die moet inkrimpen `min-width: 0` krijgen.
