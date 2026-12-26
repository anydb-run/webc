# Konteynera nîşandana kodê ya rengê sivik û kopîkirina bi yek-klikê

Parçeyên kodê û çarçoveyên fermanên yek-satrî bi xuyangê şûşeyî û gradyana nazik a rengê sivik, bi tîpê `Copy` ya navxweyî ji bo kopîkirinê.

## Xalên girêdanê

Dema ku tenê beşek nivîsê tê nîşandan, `Code(dom, text)` bi kar bînin. Nîşana zimanê û awayê rêzî dikarin bên paşguhkirin. Dema ferman diguhere, rasterast `setText(next)` bang bikin; bişkojka kopiyê naveroka nûkirî dixwîne. Dema blokê kodê tê rakirin, `unmount()` bang bikin da ku têkiliya kopiyê jî paqij bête kirin.

## Mînakên bikaranînê

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametre û nirxên vegerandî

- `dom`：Girêdana xala xanî
- `text`：stringa destpêk a kodê, paşê bi `setText(text)` li cihê xwe tê nûkirin
- `lang`：Nîşandana zimanê bijarte
- `inline`：Ka moda fermana yek-satrî ya kompakt tê çalak kirin an na, bi xweber `false`
- Vegerandina `[setText, unmount]`：Fonksiyona nûkirina naverokê û fonksiyona paqijkirina rakirinê
- Dema girêka kodê heye, ji bo zêdekirina bişkojka kopiyê li konteynerê, derxistina navdar `codeCopy(root, code)` bi kar bînin. Bi bangkirina fonksiyona paqijkirinê ya ku vedigere, hûn dikarin bişkojka jê bikin û kodê orîjînal biparêzin.
