# Forsinket visning af topplaceret refresh-progressbalk (understøtter single-instance-idempotens og samtidige tællinger)

Viser en forsinket load-progressbalk øverst i viewporten. Standardforsinkelsen er 200 millisekunder for at undgå blink ved hurtige anmodninger, og flere samtidige anrop slås automatisk sammen til én progressbalk.

## Brugseksempel

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametre og eksport

- `barStart(delay_ms = 200, host = null)`：starter en loadtælling og returnerer en idempotent `done()`-funktion til afslutning. Gentagne anrop til `done()` er sikre
- `barRun(fn, delay_ms = 200, host = null)`：omslutter en asynkron opgave, starter og stopper progressbalken automatisk, og returnerer opgavens resultat
- `barDone(host)`：afslutter og fjerner progressbalken på den angivne vært
- `delay_ms`：forsinkelsen i millisekunder. `0` betyder, at progressbalken vises øjeblikkeligt
- `host`：containernoden til montering. Standardværdien er `document.body`
- Standardexporten svarer til `barStart`
