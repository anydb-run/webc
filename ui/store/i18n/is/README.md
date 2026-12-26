# Læsing og ritun staðbundinna varanlegra lykla-gilda

Öryggisumbúð fyrir læsingu og ritun strengja í `localStorage` vafrans, samhæfð SSR eða umhverfum án vistunarréttinda.

## Lykilatriði við innleiðingu

Sendu inn ekki-tóma geymslulykil og gildisstreng. `storeRead(key)` skilar tómum strengi þegar engin skrá er til eða geymslan er óaðgengileg. Þegar þarf að vista skipulögð gögn, velur kallandinn kóðunarhætti. Mismunandi íhlitar nota óháða lykla til að forðast að stillingar þeirra yfirskrifi hvort annað.

## Notkunardæmi

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Útfluttt viðmót

- `storeRead(key)`: Lesur strenglykil-gildi, skilar tómum streng ef vistun er ekki tiltæk eða gildið er tómt
- `storeWrite(key, val)`: Skrifar strenglykil-gildi, sleppir hljóðlega ef `key` er tómur eða vistun er ekki studd í umhverfinu
