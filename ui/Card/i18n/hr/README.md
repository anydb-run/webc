# Besprijekorne kartice i popisi od matiranog stakla

Poluprozirne kartice za poveznice i akcije sa staklenim izgledom te prilagodljivi mrežasti popisi; pri prelijetanju mišem s desne strane pojavljuje se tanka strelica, a podržano je i istaknuto stanje aktivacije.

## Primjer uporabe

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Jednim klikom kopiraj komponentu', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri i izvozi

- Zadani izvoz `Card(dom, item_li, onPick)`: montira mrežu kartica, pri čemu svaki element glasi `[name, brief, href?]`, a vraća `[setList, unmount, setActive]`
- Imenovani izvoz `cardOne(dom, name, brief, href, onTap)`: montira jednu karticu i vraća `unmount()`
