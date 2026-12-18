# Könnyű virtuális átfedő görgetősáv-konténer

Elrejti az eredeti görgetősávot, és mindkét tengelyen lebegő, húzható csúszkát rajzol.

## Példahasználat

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paraméterek és visszatérési értékek

- Külső, rögzített magasságú vagy szélességű gazdacsomópont
- `axis`: a görgetés iránya, `'v'` (függőleges) vagy `'h'` (vízszintes)
- cls: további stílusosztály neve
- Visszaadja a `[inner, sync, unmount]` értéket: a tartalmi konténer, az újraszámítási függvény és a felszabadítási függvény.
