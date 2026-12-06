# Kadi na Orodha za Kioo Kisavu

Kadi za viungo/operesheni zenye muonekano wa kioo cha nusu-thabiti pamoja na orodha ya gridi inayozoea; wakati wa kupaza kipanya, mshale mwembamba hujitokeza upande wa kulia na hali iliyochaguliwa inaonyeshwa kwa uwepo.

## Mfano wa Matumizi

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Nakili kipengele kwa kubonyeza mara moja', '/Copy']],
  ([name]) => console.log(name)
)
```

## Vigezo na Utoaji

- Utoaji wa chaguo-msingi `Card(dom, item_li, onPick)`: huunganisha gridi ya kadi, kila kipengele ni `[name, brief, href?]`, na hurudisha `[setList, unmount, setActive]`
- Utoaji ulioitwa `cardOne(dom, name, brief, href, onTap)`: huunganisha kadi moja na kurudisha `unmount()`
