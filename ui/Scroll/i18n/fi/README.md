# Kevyt virtuaalinen päällekkäinen vierityspalkkikontti

Piilota natiivi vierityspalkki ja piirrä sekä vaakasuunnassa että pystysuunnassa kelluvat vedettävät liukusäätimet.

## Liittämisen periaatteet

Varaa ensin isännälle vieritettävä korkeus tai leveys ja liitä alaisisältö palautettuun `inner`-elementtiin. Kun sisältöä lisätään tai poistetaan asynkronisesti tai kun elementti tulee piilotettuna näkyviin, kutsu `sync()`-metodia vierityspalkin päivitystä varten. Purkauttamisessa tyhjennä ensin alaisisältö ja kutsu sitten `unmount()`-metodia.

## Käyttöesimerkki

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrit ja palautusarvot

- `dom`：Ylempi, kiinteän korkeuden tai leveyden omaava emopäde
- `axis`: vierityssuunta, `'v'` (pystysuunta) tai `'h'` (vaakasuunta)
- `cls` on lisätyyliklassin nimi. Putoavaluetteloille ja muille pystysuuntaisille listoille, joiden korkeus ei ole kiinteä, voi käyttää `Scroll(container, 'v', 'Fit')`-ratkaisua. Aseta `max-height` vierityskomponentin juurisolmukolle `.Scroll.V.Fit`. Kun sisältöä on vähän, korkeus mukautuu sisällön mukaan, ja kun sisältö ylittää enimmäiskorkeuden, vierityspalkille varataan automaattisesti tilaa.
- Palauttaa `[inner, sync, unmount]`: sisältökontainerin, kokojen uudelleenlaskentafunktion ja tuhoamistoiminnon
- Jos tarvitset seurata vieritystä, sijainnin muuttumista tai nollauksia, käytä nimettyä vientiä `scrollView(inner)` saadaksesi todellisen vierityssolmun.
