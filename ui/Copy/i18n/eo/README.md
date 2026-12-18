# Unuklika kopi-ikona butonkomponanto (kun ŝpruca konsilo kaj aŭtomata restarigo)

Kompakta ikona kopiregilo, kiu post ŝvebo aŭ klako montras la staton per ŝveba ŝpruca konsilo kaj aŭtomate restariĝas post du sekundoj.

## Ekzemplo de uzado

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametra priskribo

- `dom`：monto-celo nodo
- `textGet()`：funkcio, kiu ĉiufoje je klako legas la tekston por kopii kaj devas returni ĉenon
- Redona valoro: `unmount()` puriga funkcio, kiu detruas eventojn, tempigilojn kaj lingvajn abonojn
