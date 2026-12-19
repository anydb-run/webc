# Vertraagd verschijnende verversingsbalk bovenaan (met ondersteuning voor singleton-idempotentie en gelijktijdige telling)

Toont een vertraagd verschijnende laadstatusbalk bovenaan het zichtbare venster. Standaard wordt een vertraging van 200 milliseconden toegepast om flikkering bij snelle verzoeken te voorkomen. Meerdere gelijktijdige aanroepen worden automatisch samengevoegd tot één enkele balk.

## Belangrijke punten voor integratie

Een enkele asynchrone taak kan rechtstreeks aan `barRun(fn)` worden overgedragen; de timing stopt zodra de uitvoering is voltooid of er een fout wordt gegenereerd. Bij handmatige integratie moet bij elke `barStart()`-aanroep de eigen `done`-functie worden opgeslagen. Als u bijvoorbeeld `() => barStart()` toewijst aan `setOnStart` van de [router](https://webc.site/zh/ui/router), zal de router deze aan het einde van de huidige navigatie aanroepen.

## Gebruiksvoorbeeld

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parameters en exports

- `barStart(delay_ms = 200, host = null)`: start een laadtelling en retourneert een idempotente `done()`-functie om de telling te beëindigen, herhaalde aanroepen van `done()` zijn veilig
- `barRun(fn, delay_ms = 200, host = null)`: omhult een asynchrone taak, start en stopt automatisch de statusbalk en retourneert het resultaat van de taak
- `barDone(host)`: dwingt het voltooien en verwijdert de statusbalk op de opgegeven host
- `delay_ms`: de vertraging in milliseconden voor weergave, `0` betekent onmiddellijke weergave
- `host`: het containerknooppunt waaraan de balk wordt gekoppeld, standaard `document.body`
- De standaardexport is identiek aan `barStart`
