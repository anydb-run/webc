# Samfellt matt glerkort og listi

Hálfgegnsæu glerútlits tengla- og aðgerðakort ásamt sjálfvirkum nettlista; við yfirferð birtist fínn örvumálsmerki hægra megin og virkt ástand er framhaldslega framhelgt.

## Notkunardæmi

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Afritun komponentu með einum smelli', '/Copy']],
  ([name]) => console.log(name)
)
```

## Stikar og útflutningur

- Sjálfgefinn útflutningur `Card(dom, item_li, onPick)`: festir kortanet, hvert atriði er `[name, brief, href?]`, skilar `[setList, setActive, unmount]`
- Nafngreindur útflutningur `cardOne(dom, name, brief, href, onTap)`: festir eitt kort og skilar `unmount()`
