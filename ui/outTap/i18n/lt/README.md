# Spaudimo už elemento ribų stebėjimas

Stebi puslapio spaudimo įvykius; kai paspaudžiama už nurodyto šakninio mazgo ribų, suaktyvinamas atgalinis skambutis. Tinka slenkantiems langams ir išskleidžiamiesiems meniu uždaryti.

## Naudojimo pavyzdys

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrai ir grąžinamos reikšmės

- `root`: ribas apibrėžiantis konteinerio mazgas; spaudimai jo viduje nesukels atgalinio skambučio
- `fn(event)`: atgalinis skambutis, suaktyvinamas paspaudus už ribų
- Grąžina valymo funkciją, skirtą pasaulinei spaudimo stebėjimo registracijai pašalinti
