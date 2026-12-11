# Bara nîşana peyamê ya sivik a ber hev (piştgirî dide rewşa normal û xebatê)

Di goşeya jorîn a rastê ya ekranê de şerîta peyamanê bi awayekî li ser hev nîşan bide, ku dikare bi destî were girtin an jî bi xweber winda bibe.

## Mînaka bikaranînê

```js
toast('Guertîn hat tohanîn', 3)
toastErr('Daxwaza torê bi ser neket')
```

## Parametre û Rabezkirin

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Bara agahdariya toast nîşan dide û fonksiyona `close()` ya girtinê vedigerîne; dema `timeout_s = 0` be, bi xweber nayê girtin
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Bara agahdariya toast bi şêweya sor a xeletiyê nîşan dide
- Vegerandina bingehîn wekî `toast` e
