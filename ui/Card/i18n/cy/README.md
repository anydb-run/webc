# Cerdiau a rhestrau gwydr matte di-dor

Cerdiau cysylltiadau/gweithrediadau â phriodwedd gwydr hanner tryloyw a rhestr grid addasol; pan fydd y llygoden dros y rhain, mae saeth denau yn ymddangos ar y dde ac maent yn cefnogi goleuo cyflwr gweithredol.

## Enghraifft o ddefnydd

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Copïo cydran â chlic sengl', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paramedrau ac allforion

- Allforiad difyniol `Card(dom, item_li, onPick)`: gosod grid cardiau, pob eitem yn `[name, brief, href?]`, yn dychwelyd `[setList, setActive, unmount]`
- Allforio enwedig `cardOne(dom, name, brief, href, onTap)`: mae'n gosod cerdyn sengl ac yn dychwelyd `unmount()`
