# Oppdateringsmålestokk øvst som viser seg med forseinking (støttar idempotens for einskildinstansar og samla teljing)

Viser ein lastemålestokk med forseinking øvst i synsfeltet. Standardforseinkinga er 200 millisekund for å unngå blink ved raske førespurnader, og fleire samtidige kallar blir automatisk slått saman til éin og same målestokk.

## Viktige punkt ved tilkopling

Ei enkelt asynkron oppgåve kan sendast direkte til `barRun(fn)`. Når oppgåva er ferdig eller kastar ein feil, blir tidsmålinga stansa. Ved manuell tilkopling må du lagre din eigen `done` kvar gong du kallar `barStart()`. Dersom du til dømes sender `() => barStart()` til `setOnStart` i [ruting](https://webc.site/zh/ui/router), vil rutinga kalle han når den aktuelle navigeringa er avslutta.

## Bruksempel

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrar og eksportar

- `barStart(delay_ms = 200, host = null)`: Startar ei ny lasteteljing og returnerer den idempotente `done()`-sluttfunksjonen, og det er trygt å kalle `done()` fleire gonger
- `barRun(fn, delay_ms = 200, host = null)`: Pakkar inn ein asynkron oppgåve og startar/stengjer målestokken automatisk og returnerer resultatet frå oppgåva
- `barDone(host)`: Tvingar fullføring og fjernar målestokken på den oppgjevne vertsnoden
- `delay_ms`: Forseinkinga i millisekund før målestokken blir synleg. `0` tyder at han blir synleg med ein gong
- `host`: Festenoden for målestokken. Standardverdien er `document.body`
- Standardeksporten er den same som `barStart`
