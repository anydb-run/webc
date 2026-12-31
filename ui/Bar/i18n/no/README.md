# Forsinket lasteindikator øverst (støtter idempotent enkeltinstans og samtidige tellinger)

Viser en forsinket lasteindikator øverst i visningsvinduet. Standardforsinkelsen er 200 ms for å unngå blink ved raske forespørsler. Flere samtidige anrop slås automatisk sammen til én felles indikator.

## Viktige punkter for integrasjon

En enkelt asynkron oppgave kan leveres direkte til `barRun(fn)`. Når eksekveringen er ferdig eller kaster en feil, stoppes tidsmålingen. Ved manuell integrasjon må du lagre din egen `done` hver gang du kaller `barStart()`. For eksempel kan du sende `() => barStart()` til `setOnStart` i [routeren](https://webc.site/zh/ui/router); routeren kaller den når den aktuelle navigeringen avsluttes.

## Brukseksempel

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametere og eksport

- `barStart(delay_ms = 200, host = null)`: Starter en lastetelling og returnerer en idempotent `done()`-avsluttningsfunksjon. Gjentatte anrop av `done()` er trygge.
- `barRun(fn, delay_ms = 200, host = null)`: Pakker inn en asynkron oppgave, starter og stopper indikatoreren automatisk og returnerer oppgavens resultat.
- `barDone(host)`: Tvinger fullføring og fjerner indikatoreren fra den angitte verten.
- `delay_ms`: Forsinkelse i millisekunder før indikatoreren vises. `0` betyr umiddelbar visning.
- `host`: Festenoden for konteinen. Standardverdi er `document.body`.
- Standardeksporten tilsvarer `barStart`
