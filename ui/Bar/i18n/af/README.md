# Vertraag verskynende bo-aan-opdateringsvoortgangsbalk (ondersteun enkelvoudige idempotensie en gelyktydige telling)

Vertoon 'n vertraag verskynende laaivoortgangsbalk bo-aan die sigbare gebied; die verstekvertraging is 200 millisekondes om flitsing weens vinnige versoeke te voorkom. Verskeie gelyktydige aanroepe word outomaties saamgevoeg tot dieselfde voortgangsbalk.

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
