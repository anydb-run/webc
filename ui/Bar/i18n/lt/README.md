# Vėluojančiai pasirodanti viršutinio atnaujinimo progreso juosta (palaiko vienikinių idempotentiškumą ir lygiagretų skaičiavimą)

Vaizdo lauko viršuje rodoma vėluojančiai pasirodanti įkėlimo progreso juosta; numatytasis delsimas – 200 milisekundžių, kad būtų išvengta mirgėjimo dėl greitų užklausų. Kelių lygiagretų iškvietimų atveju jie automatiškai sujungiami į vieną progreso juostą.

## Prisijungimo pagrindai

Atskirą asinchroninę užduotį galima tiesiog perduoti `barRun(fn)` – pasibaigus vykdyjimui arba kilus klaidai, laikmatis sustabdomas. Prisijungiant rankiniu būdu, kiekvieną kartą iškviečius `barStart()` reikia išsaugoti savo `done`. Pavyzdžiui, perduodant `() => barStart()` [maršrutizatoriaus](https://webc.site/zh/ui/router) funkcijai `setOnStart`, maršrutizatorius ją iškviestų pasibaigus navigacijai.

## Naudojimo pavyzdys

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrai ir eksportai

- `barStart(delay_ms = 200, host = null)`: paleidžia vieno įkėlimo skaičiavimą ir grąžina idempotentišką `done()` pabaigos funkciją; pakartotinis `done()` iškvietimas yra saugus
- `barRun(fn, delay_ms = 200, host = null)`: apgaubia asinchroninę užduotį, automatiškai paleidžia ir sustabdo progreso juostą bei grąžina užduoties rezultatą
- `barDone(host)`: priverstinai užbaigia ir pašalina progreso juostą nurodytame konteineryje
- `delay_ms`: delsimas milisekundėmis iki pasirodymo; `0` reiškia, kad juosta pasirodys iškart
- `host`: tvirtinimo konteinerio mazgas; pagal numatytuosius nustatymus – `document.body`
- Numatytasis eksportas yra tas pats kaip `barStart`
