# Travidebla flota fiksita-supra naviga bendo

Travidebla senranda naviga bendo kun duflankaj fendoj, kiu subtenas aŭtomatan retiriĝon je malsuprenrulado de la rulla ujo kaj aperon je suprenrulado.

## Ekzemplo de uzo

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametroj kaj returnitaj valoroj

- `dom`：la gastiga nodo por montado
- `scroll_view`：opcia ujo por aŭskulti rulumon; post transdono, aktivigas retiriĝon je malsuprenrulado kaj aperon je suprenrulado
- Returnas `[left, right, unmount]`：la ujoj por la maldekstra kaj dekstra fendoj, kaj la purigofunkcio por demontado
