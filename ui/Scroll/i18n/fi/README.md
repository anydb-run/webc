# Kevyt virtuaalinen päällekkäinen vierityspalkkikontti

Piilota natiivi vierityspalkki ja piirrä sekä vaakasuunnassa että pystysuunnassa kelluvat vedettävät liukusäätimet.

## Käyttöesimerkki

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrit ja palautusarvot

- `dom`：Ylempi, kiinteän korkeuden tai leveyden omaava emopäde
- `axis`: vierityssuunta, `'v'` (pystysuunta) tai `'h'` (vaakasuunta)
- `cls`：Lisätään tyyliluokan nimi
- Palauttaa `[inner, sync, unmount]`: sisältökontainerin, kokojen uudelleenlaskentafunktion ja tuhoamistoiminnon
