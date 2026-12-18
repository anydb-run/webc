# Basis materiaal en ontwerptokens voor vloeibaar glas

Biedt voor de hele site uniforme `:root` CSS-tokens voor visuele en lay-outvariabelen, plus de `.Lg`-klasse voor een halftransparant liquid-glass-oppervlak, waarmee de host variabelen kan overschrijven om met één handeling het thema en de paginabreedte aan te passen.

## Gebruiksvoorbeeld

```js
const panel = $div('Lg')
```

## Ingebouwde variabelen en stijlen

- Kleurtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oppervlakteverlopen en titeltextuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, en de centraal gedefinieerde herbruikbare verlopen `--bg-ctl` (glasoppervlak voor knoppen/selectors), `--bg-err` (waarschuwingsrood), `--bg-hint` (lichte tint van de themakleur), `--bg-lift`/`--bg-lift-hot` (licht verhoogd oppervlak en hover), `--bg-code` (codeachtergrond); componenten verwijzen rechtstreeks via `var(--bg-*)` en schrijven niet langer eigen fallback-verlopen
- Lay-out- en ritmetokens: `--w-max` (maximale containerbreedte, standaard `1360px`), `--pad-x` (desktop `24px` / mobiel `16px`), `--sp-sec` (bovenmarge sectie-titel `16px` / mobiel `14px`), `--nav-top` (bovenoffset van de vastgeplakte zijbalk `68px`; bij `:root.NavHide` in opgevouwen toestand automatisch omgeschakeld naar `16px`)
- Stijlklasse `.Lg`: doorschijnend matglas-achtergrond, dunne rand en subtiel hoogtepunt aan de binnenzijde bovenaan
