# Adaptiv tekstskriftstørrelse

Bruger offscreen-canvas-måling og dynamisk programmering til linjeskift til automatisk at beregne den mest afbalancerede skriftstørrelse, der passer til containerens bredde, uden DOM-reflow.

## Integrationspunkter

Standardeksporten er `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Returnerer `[sync, stop]`. Når `prop` angives, skrives der til den angivne CSS-variabel (f.eks. `'--hero-size'`); når den udelades, skrives der direkte til `fontSize`.

Komponenten beregnes straks én gang ved montering og genbruger `watchLayout` fra `dom/resize.js` til samtidigt at overvære `ResizeObserver`, `document.fonts.ready` og `loadingdone`; efter skift af tekst eller sprog kaldes `sync()` til at opdatere. Hvis indholdet er tomt eller beholderens bredde er `0`, udelades opdateringen. Kald af `stop()` afbryder overvågningen og fjerner de indlejrede stilarter eller variabler, der er blevet skrevet.

Den rene algoritmeindgang `ui/textFit/fit.js` afhænger ikke af DOM og kan importeres separat og genbruges i test eller under build.

## Anvendelseseksempel

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Udløs manuelt, når teksten ændres
sync()
// Ryd op ved afmontering
stop()
```

## Parametre og returværdier

- `el`: Det tekstelement, der skal have adaptiv skriftstørrelse
- `min_size = 16`: Mindste skriftstørrelse (px)
- `max_size = 26`: Største skriftstørrelse (px)
- `prop = ''`: Navn på mål-CSS-variablen; hvis tom, skrives der til `el.style.fontSize`
- `max_lines = 4`: Maksimalt tilladt antal linjer
- Returnerer `[sync, stop]`: Manuel genberegningsfunktion og idempotent oprydningsfunktion
