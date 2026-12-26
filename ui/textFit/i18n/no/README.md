# Adaptiv skriftstørrelse for tekst

Måler ved avskjermet lerret og bruker dynamisk programmering for linjestrekking, og beregner automatisk den mest balanserte skriftstørrelsen som matcher containerens bredde – uten å utløse DOM-omleggning.

## Integreringspunkter

Standardeksport: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Returnerer `[sync, stop]`. Ved oppgitt `prop` skrives det til den angitte CSS-variabelen (f.eks. `'--hero-size'`), ved utelatt `prop` skrives det direkte til `fontSize`.

Komponenten beregnes en gang umiddelbart ved montering, og gjenbruker `watchLayout` fra `dom/resize.js` for samtidig å overvåke `ResizeObserver`, `document.fonts.ready` og `loadingdone`; etter endring av tekst eller språk kalles `sync()` for å oppdatere. Hvis innholdet er tomt eller konteinerens bredde er `0`, hoppes oppdateringen over. Ved å kalle `stop()` kobles overvåkingen fra, og skrevne innlinjestiler eller variabler fjernes.

Rent algoritme-inngangspunkt `ui/textFit/fit.js` er uavhengig av DOM og kan importeres separat og gjenbrukes i tester eller byggfase.

## Brukseksempler

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manuell utløser etter endring av tekst
sync()
// Rydding ved avinstallasjon
stop()
```

## Parametrer og returverdier

- `el`: Tekstelement som skal ha adaptiv skriftstørrelse
- `min_size = 16`: Minimumsskriftstørrelse (px)
- `max_size = 26`: Maksimal skriftstørrelse (px)
- `prop = ''`: Mål-CSS-variabelnavn, ved tom verdi skrives det til `el.style.fontSize`
- `max_lines = 4`: Tillatt maksimalt antall linjer
- Returnerer `[sync, stop]`: Manuell nyberegning og idempotent rydding
