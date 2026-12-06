# Einn-smellur afritunartáknaflögnuþáttur (með sprettiglugga og sjálfvirkri endurstillingu)

Þjappað stýri til að afrita tákn; þegar farið er yfir eða smellt á birtist sprettigluggi með stöðu og endurstillist sjálfkrafa eftir tvær sekúndur.

## Dæmi um notkun

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Lýsing á parum

- `dom`: markmiðsnútur fyrir viðhengi
- `textGet`: strengur sem á að afrita eða fall sem les texta `() => string`
- Afkastagildi: `unmount()`, hreinsifall sem eyðir atburðum, tímamælum og áskriftum að tungumáli
