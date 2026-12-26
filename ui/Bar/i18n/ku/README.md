# Şerîna pêşveçûna nûvekirina jorîn a ku bi derengî xuya dibe (piştgirî dide yekanebûna yekcarî û hejmartina hevdemî)

Li jorê dîmenderê şerîna pêşveçûna barkirinê ya ku bi derengî xuya dibe nîşan dide; bi awayê bingehîn 200 mîlîçirkeyan dereng dixe da ku ji çirpandina daxwazên bilez dûr bikeve; çend bangkirinên hevdem bi xweber di heman şerîna pêşveçunê de tên yekkirin.

## Xalên girêdanê

Peydehakeke asînkron a bi tenê dikare rasterast were spartin `barRun(fn)`; piştî bidawîbûna pêkanînê an derketina xeletiyê demjêr raweste. Dema bi destan tê girêdan, her carê ku `barStart()` were gazîkirin divê `done`-ya xwe biparêzî. Mînakî, `() => barStart()` danî `setOnStart`-a [routerê](https://webc.site/zh/ui/router); router dê di dawîbûna vê rêwîtiyê de wê gazî bike.

## Mînaka bikaranînê

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametre û derxistin

- `barStart(delay_ms = 200, host = null)`: Hejmartina barkirinê carekê dest pê dike û fonksiyona dawîkirinê ya yekcarî `done()` vedigere; bangkirina dubare ya `done()` ewle ye
- `barRun(fn, delay_ms = 200, host = null)`: Karê asînkron tê çarçovekirin, şerîna pêşveçunê bi xweber dest pê dike û rawestiye, û encama kar vedigere
- `barDone(host)`: Şerîna pêşveçunê li ser hosta diyarkirî bi zorê temam dike û paqij dike
- `delay_ms`: Hejmara mîlîçirkeyên derengxistinê; `0` tê wateya xuyabûna yekser
- `host`: Girêka konteynera veqetandî; bi awayê bingehîn `document.body`
- Derxistina bingehîn wekî `barStart` e
