# Komponent for ikonknapp for kopiering med eitt klikk (med boblevarsel og automatisk tilbakestilling)

Kompakt ikonkopieringskontroll; ved hover eller klikk viser han status via ei svevande boble og blir automatisk tilbakestilt etter to sekund.

## Brukseksempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskriving

- `dom`: målnode for montering
- `textGet()`：funksjon som les teksten som skal kopierast kvar gong ein klikkar, og må returnere ei streng
- Returverdi: `unmount()`-oppryddingsfunksjon, som øydelegg hendingar, timarar og språkabonnement
