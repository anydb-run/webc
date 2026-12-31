# Ylävalikon mukaisesti sijaintiinsa ja korkeuteensa säätävä kiinnittyvä sivupalkki

Lisää sivupalkkiin `.DocRail`, jotta se sijoittuu pääsisällön viereen. Sivua vieritettäessä sivupalkki pysyy navigoinnin alapuolella, ja sen sisältö voidaan vierittää itsenäisesti, jos se on liian pitkä.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumenttien navigoinnissa, artikkelien sisällysluetteloissa ja blogien aikajanoissa käytetään [Scroll](https://webc.site/zh/ui/Scroll) -vierittelyluetteloa, jossa otsikot ja suodatinpalkki pysyvät ylhäällä. Kun luettelo ylittää käytettävissä olevan korkeuden, vierityspalkki näkyy vierittämällä tai siirtämällä osoitin liukusäätimen alueelle. Artikkelia vaihdettaessa nykyinen kohta vieritetään näkyviin.
- `--nav-top` määrittää kiinnittymiskohdan; oletusarvona on varattu 82 px.
- `--rail-gap` määrittää alareunan tyhjennän; oletusarvona on varattu 20 px. Näiden kahden etäisyyden summa vähennetään enimmäiskorkeudesta `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) ja [Timeline](https://webc.site/zh/ui/Timeline) sisältävät jo sivupalkin tyylit. Useampisarakkeiseen asetelmaan voidaan käyttää [DocGrid](https://webc.site/zh/ui/DocGrid) -komponenttia.
