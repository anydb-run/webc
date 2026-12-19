# Viivitusega ilmuv ülemine värskendamise edenemisriba (toetab singleton-idempotentsust ja paralleelset lugemist)

Näitab vaateakna ülaosas viivitusega ilmuvat laadimise edenemisriba, vaikeviivitus on 200 millisekundit, et vältida kiirete päringute põhjustatud sähvatust; mitu paralleelset kutset ühendatakse automaatselt üheks edenemisribaks.

## Ühenduse võtmepunktid

Üksiku asünkroonse ülesande saab otse `barRun(fn)`-ile anda; täitmise lõppedes või vea tekke korral ajastus peatub. Manuaalsel ühendamisel tuleb iga `barStart()` korral oma `done` säilitada. Näiteks kui anda `() => barStart()` [marsruudi](https://webc.site/zh/ui/router) `setOnStart`-ile, kutsub marsruut seda selle navigeerimistegemise lõppedes.

## Kasutusnäide

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parameetrid ja eksport

- `barStart(delay_ms = 200, host = null)`: käivitab ühe laadimise loenduse ja tagastab idempotentsed `done()` lõpetamisfunktsiooni, korduv `done()` kutsumine on ohutu
- `barRun(fn, delay_ms = 200, host = null)`: ümbritseb asünkroonse ülesande, käivitab ja peatab edenemisriba automaatselt ning tagastab ülesande tulemuse
- `barDone(host)`: sunnib edenemisriba lõpetamist ja eemaldab selle määratud peremeesobjektist
- `delay_ms`: viivitus enne ilmumist millisekundites, `0` tähendab kohest ilmumist
- `host`: kinnitamise konteineri sõlm, vaikeväärtus on `document.body`
- Vaikeeksport on samaväärne `barStart`-iga
