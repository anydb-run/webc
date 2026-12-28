# Vertraag verskynende bo-aan-opdateringsvoortgangsbalk (ondersteun enkelvoudige idempotensie en gelyktydige telling)

Vertoon 'n vertraag verskynende laaivoortgangsbalk bo-aan die sigbare gebied; die verstekvertraging is 200 millisekondes om flitsing weens vinnige versoeke te voorkom. Verskeie gelyktydige aanroepe word outomaties saamgevoeg tot dieselfde voortgangsbalk.

## Toegangspunte

'n Enkele asynchrone taak kan direk aan `barRun(fn)` oorgedra word; of wanneer 'n fout veroorsaak word, sal die tydmeting stop. Wanneer dit handmatig geïntegreer word, moet u elke keer wat `barStart()` aanroep, u eie `done` stoor. As u byvoorbeeld `() => barStart()` aan die `setOnStart` van die [roeteerder](https://webc.site/zh/ui/router) oordra, sal die roeteerder dit aan die einde van die huidige navigasie aanroep.

## Gebruikvoorbeelde

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parameters en uitvoere

- `barStart(delay_ms = 200, host = null)`：Begin 'n laaitem telling en gee 'n idempotente `done()`-eindigingsfunksie terug; herhaalde aanroepe van `done()` is veilig
- `barRun(fn, delay_ms = 200, host = null)`：Pak 'n asinchrone taak in, skakel die voortgangsbalk outomaties aan en af, en gee die taakresultaat terug
- `barDone(host)`：Dwing voltooiing af en verwyder die voortgangsbalk op die gespesifiseerde gasheerknoop
- `delay_ms`：Vertragingstyd in millisekondes voor die balk verskyn; `0` beteken onmiddellike vertoning
- `host`：Die containerknoop waaraan die balk geheg word; verstek is `document.body`
- Die verstekuitvoer is dieselfde as `barStart`
