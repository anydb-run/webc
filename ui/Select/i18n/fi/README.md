# Nestemäisen lasin pudotusvalitsin

Puhtailla funktioilla räätälöity samean lasin tyylinen kelluva pudotusvalintakomponentti, joka tukee vaihtoehtojen tekstien dynaamista päivittämistä ajon aikana, siirtymistä näppäimistön nuolinäppäimillä sekä sulkemista ulkopuolelle napsauttamalla.

## Käyttöesimerkki

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Palauttaa `{ setVal, getVal, setOpts, unmount }`: funktiot arvon asettamiseen, arvon hakemiseen, vaihtoehtojen dynaamiseen päivittämiseen sekä poistamiseen ja siivoamiseen.
