# Unuklaka kopiklaka komponento (kun sukcesa stato-informo kaj aŭtomata restarigo)

Kruplatforma kopiaĵa regilo, kiu funkcias per la sama aro de funkciaj primitivoj kaj en la TTT kaj en Lynx.

## Ekzemplo de uzado

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametra priskribo

- `dom`：monto-celo nodo
- `textGet`: funkcio `() => string`, kiu legas la tekston por kopiado kiam oni alklakas por kopii
- `unmount()` estas puriga funkcio, kiu detruas eventojn kaj lingvajn abonojn
