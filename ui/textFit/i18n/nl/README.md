# Zelfaangepaste tekstlettergrootte

Met offscreen-canvasmeting en dynamische programmatie voor regelafbreking wordt automatisch de meest gebalanceerde lettergrootte berekend die exact bij de containerbreedte past, zonder DOM-reflow.

## Integratiepunten

Standaardexport `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Retourneert `[sync, stop]`. Bij het doorgeven van `prop` wordt de opgegeven CSS-variabele geschreven (bijv. `'--hero-size'`); bij achterlaten wordt rechtstreeks in `fontSize` geschreven.

Het component voert bij het monteren direct een eerste berekening uit en hergebruikt `watchLayout` uit `dom/resize.js` om gelijktijdig `ResizeObserver`, `document.fonts.ready` en `loadingdone` te bewaken. Na een tekst- of taalwijziging wordt `sync()` aangeroepen om te vernieuwen. Bij lege inhoud of een containerbreedte van `0` wordt de update overgeslagen. Het aanroepen van `stop()` beëindigt de bewaking en verwijdert geschreven inline-stijlen of variabelen.

De pure algoritme-ingang `ui/textFit/fit.js` is DOM-vrij en kan afzonderlijk worden geïmporteerd voor hergebruik in tests of bij de build.

## Gebruikvoorbeelden

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Handmatig aanroepen na tekstwijziging
sync()
// Opschonen bij uitmonteren
stop()
```

## Parameters en retourwaarden

- `el`: tekstelement voor zelfaangepaste lettergrootte
- `min_size = 16`: minimale lettergrootte (px)
- `max_size = 26`: maximale lettergrootte (px)
- `prop = ''`: doel-CSS-variabealnaam; indien leeg, wordt in `el.style.fontSize` geschreven
- `max_lines = 4`: maximaal toegestaan aantal regels
- Retourneert `[sync, stop]`: handmatige herberekeningsfunctie en idempotente opschoningsfunctie
