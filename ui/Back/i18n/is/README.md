# Hringlaga frostgler afturhnappur

Hringlaga frostgler afturhnappur sem samræmist útfærslu almennta verkfærahnappa, með stuðningi við hlekkjafærslu og sérsniðna smellviðbrögð.

## Aðgangspunktar

Það nægir að senda `Back(dom, href)` við hlekk. Þegar tengt er við leiðakerfið, sendu einnig `onTap(event)`; þá kemur íhluturinn í veg fyrir sjálfgefna hlekkjastýringu og afturkallið ákvarðar áfangastaðinn. Fyrir hreinan hnapp er notuð autt slóð. Þegar fjarlægt er úr leiðakerfinu, kallaðu aflögnsfallið sem skilað var.

## Notkunardæmi

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Stiklar og viðgöf

- `dom`: Gestanóta sem hnappurinn er festur á
- `href`: Hlekkur sem farið er á, sjálfgefið `'/';` ef tóm striga er send, er sýnt sem smellanlegur hnappur
- `onTap(e)`: Valfrjálst smellviðbragð
- Viðgöf: `unmount()` hreinsifall sem fjarlægir nótuna og losar atburðar- og tungumálaáskráningar
