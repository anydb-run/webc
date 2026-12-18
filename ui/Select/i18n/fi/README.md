# Nestemäisen lasin pudotusvalitsin

Puhtailla funktioilla räätälöity samean lasin tyylinen kelluva pudotusvalintakomponentti, joka tukee vaihtoehtojen tekstien dynaamista päivittämistä ajon aikana, siirtymistä näppäimistön nuolinäppäimillä sekä sulkemista ulkopuolelle napsauttamalla.

## Käyttöesimerkki

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametrit ja paluuarvot

- `dom`: kiinnitettävä isäntäsolmu
- `opt_li`: valinnaisiden tupleluekkojen lista `[[value, label, meta?], ...]`, jossa `meta` on oikealla puolella heikennettynä esitettävä lisätieto, kuten lukujen määrä, ja jossa käytetään tasalevyisiä numeroita
- `val`: oletuksena valittu arvo
- Valikkosolmuissa on `data-val` (arvo), `.OptTxt` (merkintä) sekä valinnainen `.OptMeta` (lisätieto), mikä helpottaa kloonauksen jälkeistä uudelleenaktivoimista DOM:n perusteella
- `onChange(val)`: valinnan muutoksen takaisinkutsufunktio
- Palauttaa `{ setVal, getVal, setOpts, unmount }`: funktiot arvon asettamiseen, arvon hakemiseen, vaihtoehtojen dynaamiseen päivittämiseen sekä poistamiseen ja siivoamiseen.
