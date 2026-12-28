# Anpassning av teckenstorlek

Använder mätning via offscreen-canvas och dynamisk programmering för radbrytning för att automatiskt beräkna den mest balanserade teckenstorlek som anpassas till behållarens bredd, utan att orsaka DOM-omläggning.

## Integrationspunkter

Standardexporten `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Returnerar `[sync, stop]`. Om `prop` anges skrivs värdet till den angivna CSS-variabeln (till exempel `'--hero-size'`), annars skrivs det direkt till `fontSize`.

Komponenten beräknar en gång direkt vid montering och återanvänder `watchLayout` från `dom/resize.js` för att samtidigt lyssna på `ResizeObserver`, `document.fonts.ready` och `loadingdone`; när text eller språk har bytts ut anropas `sync()` för att uppdatera. Uppdateringar skippas om innehållet är tomt eller om behållarens bredd är `0`. Anrop av `stop()` bryter lyssnarna och rensar de inskrivna inline-stilarna eller variablerna.

Den ren algoritm-entrépunkt `ui/textFit/fit.js` har inget DOM-beroende och kan importeras separat samt återanvändas vid testning eller bygg.

## Användningsexempel

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manuell utlösning efter textändring
sync()
// Rensning vid avmontering
stop()
```

## Parametrar och returvärde

- `el`: Textelement vars teckenstorlek ska anpassas automatiskt
- `min_size = 16`: Minsta teckenstorlek (px)
- `max_size = 26`: Största teckenstorlek (px)
- `prop = ''`: Mål-CSS-variabelnamn; om tomt skrivs värdet till `el.style.fontSize`
- `max_lines = 4`: Maximalt tillåtet antal rader
- Returnerar `[sync, stop]`: Manuell omberäkningsfunktion och idempotent rensningsfunktion
