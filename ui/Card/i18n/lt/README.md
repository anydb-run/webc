# Sklandžiai matiniai stiklo kortelės ir sąrašai

Permatomos stiklo tekstūros nuorodų/veiksmų kortelės ir prisitaikantis tinklelinis sąrašas; užvedus pelę dešinėje pasirodo plonas rodyklės galiukas, o aktyvioje būsenoje kortelė išryškinama.

## Naudojimo pavyzdys

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponentas, kurį galima nukopijuoti vienu paspaudimu', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrai ir eksportas

- Numatytasis eksportas `Card(dom, item_li, onPick)`: prijungia kortelių tinklelį, kurio kiekvienas elementas yra `[name, brief, href?]`, ir grąžina `[setList, unmount, setActive]`
- Vardinis eksportas `cardOne(dom, name, brief, href, onTap)`: prijungia vieną kortelę ir grąžina `unmount()`
