# Sernavê gradyentî yê navendkirî û çapkirî

Ji bo kombînasyona sernavê mezin û binsernavê navendkirî li jorê rûpelê, bi `background-clip: text` û siyê hundirîn ê Crisp re hesteke zelal a çapandina kevnar diafirîne.

## Xalên girêdanê

Piştî montkirinê, `init(title, brief?)` bi awayekî hevdemî bang bikin da ku sernav û bin-sernav bên danîn. Dema parametreya duyemîn nayê dayîn, bin-sernav tê valakirin. Dema ziman tê guhertin, girêka orîjînal tê parastin; dema rûpel tê hilweşandin, `unmount()` bang bikin.

## Mînaka bikaranînê

```js
const [init, unmount] = H1(host)
init('WebC', 'Pirtûkxaneya pêkhateyên pir-platformî ya hêsan')
```

## Parametre û nirxên vegerandî

- `dom`: xala mêvandar a veqetandî
- `title`: nivîsa sernavê sereke
- `brief`: nivîsa bin-sernavê
- `[init, unmount]` vedigerîne, ji bo nûkirina naverokê û rakirina pêkhateyê
