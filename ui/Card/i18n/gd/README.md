# Cairtean glainne mì-shoilleir agus liostaichean gun chrios

Cairtean ceangail/obraichte le coltas glainne leth-shoilleir agus liostaichean grìd atharrachail; nuair a thathar a' suirgeadh orra, nochdaidh saighead bheag air an taobh dheas agus tha iad a' toirt taic do shoilleachadh ann an staid ghnìomhach.

## Eisimpleir cleachdaidh

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Dèan lethbhreac den cho-phàirt le aon bhriogadh', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paramadairean agus às-tharraingean

- Eileachadh àbhaisteach `Card(dom, item_li, onPick)`：grìdean cairtean a chur an sàs, far a bheil gach nì na `[name, brief, href?]`, agus `[setList, setActive, unmount]` a thoirt air ais
- Tha `cardOne(dom, name, brief, href, onTap)` air a às-tharraing le ainm: ceangail cairt aon agus till `unmount()`
