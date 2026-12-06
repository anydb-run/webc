# Cairtean glainne mì-shoilleir agus liostaichean gun chrios

Cairtean ceangail/obraichte le coltas glainne leth-shoilleir agus liostaichean grìd atharrachail; nuair a thathar a' suirgeadh orra, nochdaidh saighead bheag air an taobh dheas agus tha iad a' toirt taic do shoilleachadh ann an staid ghnìomhach.

## Eisimpleir cleachdaidh

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Dèan lethbhreac den cho-phàirt le aon bhriogadh', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paramadairean agus às-tharraingean

- Tha `Card(dom, item_li, onPick)` air a às-tharraing mar àbhaist: ceangail grìd nan cairtean, far a bheil gach nì mar `[name, brief, href?]`, agus till `[setList, unmount, setActive]`
- Tha `cardOne(dom, name, brief, href, onTap)` air a às-tharraing le ainm: ceangail cairt aon agus till `unmount()`
