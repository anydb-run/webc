# Tilpassing av tekststorleik

Måling med avskjerma kanvas og dynamisk programmering for linjeskifting gjer at fontstorleik blir automatisk rekna ut til å vere mest mogleg balansert og tilpassa containerbreidda, utan noka DOM-reflow.

## Viktige integreringspunkt

Standardeksport `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Retner `[sync, stop]`. Når `prop` er overført, skriv til den oppgitte CSS-variabelen (til dømes `'--hero-size'`); om han er utelaten, skriv direkte til `fontSize`.

Komponenten reknar straks ut ei gong ved montering, og gjenbrukar `watchLayout` frå `dom/resize.js` for samstundes å lytte til `ResizeObserver`, `document.fonts.ready` og `loadingdone`; etter at teksten eller språket er bytt, kallast `sync()` for å oppdatere. Når innhaldet er tomt eller breidda på behaldaren er `0`, hoppast oppdateringa over. Kalling av `stop()` sekkjar av lyttinga og fjernar innligna stilar eller variablar.

Den reine algoritme-inngangen `ui/textFit/fit.js` er ikkje avhengig av DOM og kan importast separat samt brukast att under testing eller bygg.

## Døme på bruk

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Manuelt utløysa etter endring av tekst
sync()
// Rydde opp ved avmontering
stop()
```

## Parameter og returverdiar

- `el`: tekstelement som skal ha tilpassa fontstorleik
- `min_size = 16`: minimum fontstorleik (px)
- `max_size = 26`: maksimum fontstorleik (px)
- `prop = ''`: namn på mål-CSS-variabel; om tom, skriv til `el.style.fontSize`
- `max_lines = 4`: maksimalt tillatne tal linjer
- Retner `[sync, stop]`: funksjon for manuell gjenberekning og idempotent ryddefunksjon
