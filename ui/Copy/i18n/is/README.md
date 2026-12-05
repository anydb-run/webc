# Ein-smellur-kopierunarhnappur (með árangursmerkingu og sjálfvirkri endurstillingu)

Yfir-kerfa kopierunarstýrieining sem virkar á Web og Lynx með sömu fallupprunamengi.

## Dæmi um notkun

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Lýsing á parum

- `dom`: markmiðsnútur fyrir viðhengi
- `textGet`: fall sem les textann sem á að kopiera við smell `() => string`
- Skilyrðisgildi: `unmount()` hreinsunarfll, eyðir atburðum og tungumálsáskráningum
