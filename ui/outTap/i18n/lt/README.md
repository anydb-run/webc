# Spaudimo už elemento ribų stebėjimas

Stebi puslapio spaudimo įvykius; kai paspaudžiama už nurodyto šakninio mazgo ribų, suaktyvinamas atgalinis skambutis. Tinka slenkantiems langams ir išskleidžiamiesiems meniu uždaryti.

## Pagrindiniai prijungimo taškai

Įduodamas saugotinas šakninis mazgas ir `fn(event)`. Spustelėjimai šakninio mazgo ir jo vaikų mazgų viduje bus ignoruojami. Kai sluoksnis uždaromas, iškviečiama grąžintoji atjungimo funkcija, o vėl atidarant ji pririšama iš naujo, kad jau paslėptas sluoksnis nebesireaguotų į spustelėjimus.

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
