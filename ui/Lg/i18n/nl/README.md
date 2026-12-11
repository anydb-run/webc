# Basis materiaal en ontwerptokens voor vloeibaar glas

Biedt voor de hele site uniforme `:root` CSS-tokens voor visuele en lay-outvariabelen, plus de `.Lg`-klasse voor een halftransparant liquid-glass-oppervlak, waarmee de host variabelen kan overschrijven om met één handeling het thema en de paginabreedte aan te passen.

## Gebruiksvoorbeeld

```js
const panel = $div('Lg')
```

## Ingebouwde variabelen en stijlen

- Kleurtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oppervlaktegradiënten en titeltextuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Lay-out- en ritmetokens: `--w-max` (globale maximale containerbreedte, standaard `1360px`), `--inset-x` (compensatie voor optische binnenmarge van capsules/zijbalk `21px`), `--pad-x` (desktop `24px` / mobiel `16px`), `--sp-sec` (bovenruimte sectietitel `16px` / mobiel `14px`), `--nav-top` (offset bovenaan de sticky zijbalk `68px`, schakelt in ingeklapte toestand van `:root.NavHide` automatisch naar `16px`)
- Stijlklasse `.Lg`: doorschijnend matglas-achtergrond, dunne rand en subtiel hoogtepunt aan de binnenzijde bovenaan
