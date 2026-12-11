# Mezu-ohol arin pilaketua (egoera arrunta eta akats-egoera onartzen dituena)

Pantailaren goiko eskuineko izkinan, eskuz itxi daitezkeen edo automatikoki desagertzen diren mezu-barrak pilatuta erakusten ditu.

## Erabilera-adibidea

```js
toast('Aldaketak gorde egin dira', 3)
toastErr('Sareko eskaerak huts egin du')
```

## Parametroak eta esportazioak

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：mezu-ohola erakusten du eta ixteko `close()` funtzioa itzultzen du; `timeout_s = 0` denean, ez da automatikoki ixten
- `toastErr(msg_or_render, timeout_s = 5, dom)`：akats-estilo gorriko mezu-ohola erakusten du
- Esportazio lehenetsia `toast`-aren berdina da
