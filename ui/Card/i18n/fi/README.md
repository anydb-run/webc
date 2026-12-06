# Saumattomat mattilasilikortit ja -luettelot

Puoliläpinäkyjä lasimaisia linkki-/toimintokortteja ja mukautuva ruudukkoluettelo, joissa hiiren kohdatessa oikealle ilmestyy ohut nuoli ja aktiivinen tila korostuu.

## Käyttöesimerkki

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Kopioi komponentti yhdellä napsautuksella', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrit ja viennit

- Oletusvienti `Card(dom, item_li, onPick)`: liittää korttiruudukon, jokainen kohde on muotoa `[name, brief, href?]`, palauttaa `[setList, unmount, setActive]`
- Nimetty vienti `cardOne(dom, name, brief, href, onTap)`: liittää yhden kortin ja palauttaa `unmount()`
