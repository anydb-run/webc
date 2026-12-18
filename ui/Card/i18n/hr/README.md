# Besprijekorne kartice i popisi od matiranog stakla

Poluprozirne kartice za poveznice i akcije sa staklenim izgledom te prilagodljivi mrežasti popisi; pri prelijetanju mišem s desne strane pojavljuje se tanka strelica, a podržano je i istaknuto stanje aktivacije.

## Primjer uporabe

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Jednim klikom kopiraj komponentu', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri i izvozi

- Zadanom izvozom `Card(dom, item_li, onPick)` montira se mreža kartica, pri čemu svaki element ima oblik `[name, brief, href?]`, a vraća se `[setList, setActive, unmount]`
- Imenovani izvoz `cardOne(dom, name, brief, href, onTap)`: montira jednu karticu i vraća `unmount()`
