# Efri hleðslustika sem birtist með tafa (styður eintækni, hliðlausa köll og samhliða teljara)

Birtir hleðslustiku efst á sjásviðnum með tafa. Staðlað tafa er 200 millisekúndur til að koma í veg fyrir flimur við hraðar beiðnir. Fjölmörgir samhliðar köll eru sjálfkrafa sameinuð í eina stiku.

## Dæmi um notkun

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Stiklar og útflutningur

- `barStart(delay_ms = 200, host = null)`: Ræsir hleðslutölu og skilar hliðlausu `done()`-lokafalli; endurkall á `done()` er hliðlaust
- `barRun(fn, delay_ms = 200, host = null)`: Umlykur ósamhliða verkefni, ræsir og stöðvar hleðslustikuna sjálfkrafa og skilar niðurstöðu verkefnisins
- `barDone(host)`: Lýkur hleðslustikunni með valdi og eyðir henni frá tilteknum gestgjafa
- `delay_ms`: Töf í millisekúndum áður en stikan birtist; `0` þýðir tafarlaust birtist
- `host`: Fестиð í tölvubeini; staðgildi er `document.body`
- Staðlaður útflutningur samsvarar `barStart`
