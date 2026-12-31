# Näppäimistön syöttötilan tunnistus ja saavutettavuuskäynnistys

Tarjoaa muokattavien syöteelementtien tunnistuksen sekä Enter- ja Space-näppäimien aktivoimisen sitomisen mukautettuihin painikkeisiin ja globaaleihin pikanäppäimiin.

## Yhdistämisen avainkohdat

Kun mukautettuihin ohjauselementteihin yhdistetään näppäimistöaktivointi, sito Enter- ja välilyöntinäppäimet funktiolla `onKeyTap(el, fn)`. Poistettaessa suorita palautettu irrotusfunktio. Alkuperäisillä painikkeilla on jo valmiina näppäimistöaktivointi. Sivun pikavalintoihin tekstinsyöttö voidaan aluksi poissulkea tarkistuksella `isEditable(event.target)`.

## Käyttöesimerkki

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Viedyt rajapinnat

- `isEditable(el)`: Tarkistaa, onko solmu tyyppiä `INPUT`, `TEXTAREA`, `SELECT` tai muokattava alue
- `onKeyTap(el, fn)`: Sitoo ei-natiiville painikesolmulle `Enter`- ja `Space`-näppäimillä käynnistyvän toiminnon ja palauttaa irtisidontafunktion

## Luettelot, ruudukot ja välilehdet

- `verticalStep(event)` palauttaa `-1` ylänuolelle ja `1` alaspainikkeelle.
- `horizontalStep(event, root?)` käsittelee vasemman ja oikean nuolen painallukset lukusuunnan mukaan. Oletuksena käytetään dokumentin lukusuuntaa. Kun säiliö annetaan parametrina, suunta määritetään säiliön todellisen asettelun perusteella.
- Molemmat funktiot estävät vain vastaavan suunnan nuolen oletuskäyttäytymisen. Muilta näppäimiltä, syöttömenetelmässä merkkijonoa muotettaessa painetuilta näppäimiltä sekä jo käsitellyiltä tapahtumilta ne palauttavat `0`.
- `cycleIndex(index, delta, size)` siirtyy luettelon päästä toiseen vaiheella `1` tai `-1`. Jos mitään ei ole valittuna, aloitetaan ensimmäisestä tai viimeisestä kohteesta. Tyhjä luettelo palauttaa `-1`.
