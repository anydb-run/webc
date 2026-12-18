# Mezu-ohol arin pilaketua (egoera arrunta eta akats-egoera onartzen dituena)

Pantailaren goiko eskuineko izkinan, eskuz itxi daitezkeen edo automatikoki desagertzen diren mezu-barrak pilatuta erakusten ditu.

## Erabilera-adibidea

```js
toast('Aldaketak gorde egin dira', 3)
toastRender((body, close) => {
  body.textContent = 'Eduki pertsonalizatua'
  close()
})
toastErr('Sareko eskaerak huts egin du')
```

## Parametroak eta esportazioak

- `toast(msg, timeout_s = 5, dom = null)`: testu hutsezko jakinarazpen-banda bat erakusten du eta `close()` ixte-funtzioa itzultzen du; `timeout_s = 0` denean ez da automatikoki ixten
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` bidez eduki pertsonalizatua erakusten du eta garbitze-funtzioa itzultzen du
- `toastErr(msg, timeout_s = 5, dom = null)`: oinarrizko implementazio bera partekatzen du, eta erro-estiloko testu-banda gorria erakusten du
- Esportazio lehenetsia `toast`-aren berdina da
