# Kartên şûşeyî mat û lîstikên bê-dûr

Kartên girêdanê/çalakiyê bi hesta şûşeyî nîv-zelal û lîstikên torê xwe-guncav; dema hilgirtinê tîrêkeke tenik li aliyê rastê xuya dibe û ronahiya rewşa çalak jî piştgirî dike.

## Mînakên bikaranînê

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Kopiyeya pêkhateyê bi yek klîkê', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametre û derxistin

- Derxistina bingehîn `Card(dom, item_li, onPick)`: tora kartan girêdide, her hêman `[name, brief, href?]` ye û `[setList, unmount, setActive]` vedigere
- Derxistina bi nav `cardOne(dom, name, brief, href, onTap)`: karteke tenê girêdide û `unmount()` vedigere
