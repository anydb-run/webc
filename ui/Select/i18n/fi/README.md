# Kevyt natiivipohjainen pudotusvalitsin

Kevyt pudotusvalintakomponentti, jossa läpinäkyvä natiivi `select` yhdistetään neutraaliin lasimaiseen tunnukseen ja joka tarjoaa natiivin ponnahdusvalikkokokemuksen sekä työpöydällä että mobiililaitteissa.

## Käyttöesimerkki

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrit ja paluuarvot

- `dom`: kiinnitettävä isäntäsolmu
- `opt_li`: vaihtoehtoluettelo, tukee merkkijonotaulukkoa tai `[value, label]`-kaksiulotteista taulukkoa
- `val`: oletuksena valittu arvo
- `onChange(val)`: valinnan muutoksen takaisinkutsufunktio
- Palauttaa `[setVal, getVal, unmount]`: arvon asetus-, arvon haku- ja poisto/siivousfunktiot
