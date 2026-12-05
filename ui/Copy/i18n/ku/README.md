# Pêkhateya bişkojka kopîkirina yek-klîkî (bi nîşandana rewşa serkeftî û vegerandina xweber)

Kontrola kopîkirina çend-platformî, di Web û Lynx de bi heman rêkûpêka fonksiyonên bingehîn dixebite.

## Mînakên bikaranînê

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## ravekirina parametran

- `dom`：girêdana girêkê ya armancê
- `textGet`：fonksiyona ku dema klîkkirina kopîkirinê naveroka ku dê were kopîkirin dixwîne `() => string`
- Nirxê vegerandinê: fonksiyona paqijkirinê ya `unmount()`, ji holê rakirina bûyeran û aboneyiya zimanî
