# Bara nîşana peyamê ya sivik a ber hev (piştgirî dide rewşa normal û xebatê)

Di goşeya jorîn a rastê ya ekranê de şerîta peyamanê bi awayekî li ser hev nîşan bide, ku dikare bi destî were girtin an jî bi xweber winda bibe.

## Xalên entegrasyonê

Nivîsek bi `toast(msg)` an `toastErr(msg)` bikar bînin. Dema ku hewce be çalakî were hundur kirin, `toastRender(render)` bikar bînin; `render(body, close)` dikare fonksiyonek paqijkirinê vegerîne. Ji bo agahdariya domdar, wextê qedandinê li 0 saz bikin û fonksiyona girtinê ya vegera wê tomar bikin, da ku di dawiya kar de were gazî kirin.

## Mînaka bikaranînê

```js
toast('Guertîn hat tohanîn', 3)
toastRender((body, close) => {
  body.textContent = 'Navek xwerû'
  close()
})
toastErr('Daxwaza torê bi ser neket')
```

## Parametre û Rabezkirin

- `toast(msg, timeout_s = 5, dom = null)`：nîşana tenê-tekstê nîşan dide û fonksiyona girtinê `close()` vedigerîne, dema `timeout_s = 0` be bi xweber nayê girtin
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` naverê xwerû diafirîne û fonksiyona paqijkirinê vedigerîne
- `toastErr(msg, timeout_s = 5, dom = null)`：heman bingeha pêkanînê bi kar tîne, nîşana teksta şewitandî ya sor nîşan dide
- Vegerandina bingehîn wekî `toast` e
