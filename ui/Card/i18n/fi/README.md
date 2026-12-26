# Saumattomat mattilasilikortit ja -luettelot

Puoliläpinäkyjä lasimaisia linkki-/toimintokortteja ja mukautuva ruudukkoluettelo, joissa hiiren kohdatessa oikealle ilmestyy ohut nuoli ja aktiivinen tila korostuu.

## Yhdistämisen avainkohdat

Kun kutsutaan `Card(dom)` komponentin liittämiseksi ja `init(item_li, index?)` tavallisen linkin näyttämiseen, selain hoitaa siirtymisen. Kun välitetään `onPick(item, index)`, napsautus vaihtaa ensin valitun kohdan ja luovuttaa alkuperäisen kohdan ja indeksin takaisinsoittokäsittelijälle, joka hoitaa navigoinnin. `setActive(-1)` poistaa korostuksen, ja sivulta poistuessa kutsutaan `unmount()`.

## Käyttöesimerkki

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Yhden napsautuksen kopiointikomponentti', '/Copy']], 0)
```

## Parametrit ja viennit

- `Card(dom, onPick?)` palauttaa `[init, setActive, unmount]`. Jokainen kohta on muotoa `[name, brief, href?]`. Jos `init`-funktion indeksistä ei ilmoiteta, edelleen voimassa oleva valittu sijainti säilytetään.
- Nimetty vienti `cardOne(dom, name, brief, href, onTap)`: liittää yhden kortin ja palauttaa `unmount()`
- `.Card > .Name` käyttää vaakasuuntaista flex-asetelmaa, jossa rivinvaihto on sallittu, jotta tilatunnisteita voidaan näyttää otsikon vieressä rinnakkain
- `.Card.Draft`: luonnostilan muunnelma, jossa on katkoviivainen keltaoranssi ohut reunus ja vaalea lämpimän sävyn lasimainen pohja; erottaa julkaisemattomat kohdat kehitysmalla
