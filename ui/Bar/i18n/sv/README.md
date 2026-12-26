# Övre uppdateringsförloppsindikator som visas med fördröjning (stödjer idempotens för enskilda instanser och samtidiga räkningar)

Visar en laddningsförloppsindikator med fördröjd visning högst upp i vyfältet. Standardfördröjningen är 200 ms för att undvika blinkning vid snabba anrop; flera samtidiga anrop slås automatiskt samman till en enda indikator.

## Viktiga anslutningspunkter

En enskild asynkron uppgift kan lämnas direkt till `barRun(fn)`; oavsett om exekveringen avslutas eller ett fel kastas stoppas tidtagningen. Vid manuell anslutning måste varje anrop av `barStart()` spara sin egen `done`. Till exempel kan `() => barStart()` lämnas till [ruterns](https://webc.site/zh/ui/router) `setOnStart`; rutern anropar den när den aktuella navigeringen är klar.

## Användningsexempel

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrar och export

- `barStart(delay_ms = 200, host = null)`: Startar en laddningsräkning och returnerar en idempotent avslutningsfunktion `done()`, upprepade anrop av `done()` är säkra
- `barRun(fn, delay_ms = 200, host = null)`: Inkapslar en asynkron uppgift, startar och stoppar automatiskt förloppsindikatorn och returnerar uppgiftens resultat
- `barDone(host)`: Tvingar fram slutförande och rensar förloppsindikatorn på den angivna värdenoden
- `delay_ms`: Fördröjningstid i ms innan visning, `0` innebär omedelbar visning
- `host`: Noden där indikatorn monteras, standard är `document.body`
- Standardexporten är identisk med `barStart`
