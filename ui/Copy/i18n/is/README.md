# Einn-smellur afritunartáknaflögnuþáttur (með sprettiglugga og sjálfvirkri endurstillingu)

Þjappað stýri til að afrita tákn; þegar farið er yfir eða smellt á birtist sprettigluggi með stöðu og endurstillist sjálfkrafa eftir tvær sekúndur.

## Dæmi um notkun

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Lýsing á parum

- `dom`: markmiðsnútur fyrir viðhengi
- `textGet()`：fall sem lesir textann sem á að afrita við hvert smell, verður að skila streng
- Afkastagildi: `unmount()`, hreinsifall sem eyðir atburðum, tímamælum og áskriftum að tungumáli
