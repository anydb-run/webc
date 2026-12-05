# Uned botwm copïo un clic (gyda hysbysiad cyflwr llwyddiant ac ailosod awtomatig)

Gyfeiriadur aml-llwyfan, sy'n rhedeg ar y Web ac ar Lynx drwy'r un set o ragfynegiadau ffwythiannol.

## Enghraifft o ddefnydd

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Disgrifiad o'r paramedrau

- `dom`：nod y targed i'w hongian
- `textGet`: ffwythiant `() => string` sy'n darllen y testun i'w gopïo wrth glicio i gopïo
- Gwerth dychwelyd: ffwythiant glanhau `unmount()`, sy’n dinistrio digwyddiadau a thioleiddiadau iaith
