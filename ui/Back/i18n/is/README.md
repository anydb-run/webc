# Hringlaga frostgler afturhnappur

Hringlaga frostgler afturhnappur sem samræmist útfærslu almennta verkfærahnappa, með stuðningi við hlekkjafærslu og sérsniðna smellviðbrögð.

## Notkunardæmi

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Stiklar og viðgöf

- `dom`: Gestanóta sem hnappurinn er festur á
- `href`: Hlekkur sem farið er á, sjálfgefið `'/';` ef tóm striga er send, er sýnt sem smellanlegur hnappur
- `onTap(e)`: Valfrjálst smellviðbragð
- Viðgöf: `unmount()` hreinsifall sem fjarlægir nótuna og losar atburðar- og tungumálaáskráningar
