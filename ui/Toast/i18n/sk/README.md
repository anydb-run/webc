# Stohovateľné ľahké oznamovacie lišty (podporujú bežný aj chybový stav)

V pravom hornom rohu obrazovky hromadne zobrazuje posúvateľné oznamovacie lišty, ktoré možno manuálne zavrieť alebo ktoré zmiznú automaticky.

## Príklad použitia

```js
toast('Zmeny boli uložené', 3)
toastRender((body, close) => {
  body.textContent = 'Vlastný obsah'
  close()
})
toastErr('Sieťová požiadavka zlyhala')
```

## Parametre a exporty

- `toast(msg, timeout_s = 5, dom = null)`：Zobrazí textové oznamovacie pásmo a vráti funkciu `close()` na zatvorenie; pri `timeout_s = 0` sa automaticky nezavrie
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` prispôsobí obsah a vráti funkciu na vyčistenie
- `toastErr(msg, timeout_s = 5, dom = null)`：Využíva spoločnú základnú implementáciu a zobrazí textové oznamovacie pásmo s červeným štýlom chyby
- Predvolený export je rovnaký ako `toast`
