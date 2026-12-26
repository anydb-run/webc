# Nestemäisen lasin pudotusvalitsin

Puhtailla funktioilla räätälöity samean lasin tyylinen kelluva pudotusvalintakomponentti, joka tukee vaihtoehtojen tekstien dynaamista päivittämistä ajon aikana, siirtymistä näppäimistön nuolinäppäimillä sekä sulkemista ulkopuolelle napsauttamalla.

## Yhdistämisen avainkohdat

Yksi kohta esitetään muodossa `[value, label, meta?]`. Kun käyttäjä valitsee kohteen, laukeaa `onChange(value)`. Ohjelma kutsuu `setVal(value)`, joka päivittää arvon oletusarvoisesti hiljaa; synkronista ilmoitusta varten kutsutaan `setVal(value, true)`. `init(opt_li, val?)` päivittää vaihtoehdot ja valitun arvon synkronisesti. Arvon jättäminen pois säilyttää yhä voimassa olevan valinnan; muussa tapauksessa ensimmäinen kohta valitaan. Purkautettaessa kutsutaan `unmount()`.

## Käyttöesimerkki

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrit ja paluuarvot

- `dom`: kiinnitettävä isäntäsolmu
- `opt_li`: valinnaisiden tupleluekkojen lista `[[value, label, meta?], ...]`, jossa `meta` on oikealla puolella heikennettynä esitettävä lisätieto, kuten lukujen määrä, ja jossa käytetään tasalevyisiä numeroita
- `val`: oletuksena valittu arvo
- Valikkosolmuissa on `data-val` (arvo), `.OptTxt` (merkintä) sekä valinnainen `.OptMeta` (lisätieto), mikä helpottaa kloonauksen jälkeistä uudelleenaktivoimista DOM:n perusteella
- `onChange(val)`: valinnan muutoksen takaisinkutsufunktio
- `Select(dom, onChange?)` palauttaa objektin `{ init, setVal, getVal, unmount }`. `getVal()` lukee nykyisen arvon, eikä `init` laukaise `onChange`-funktiota.
