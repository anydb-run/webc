# Cairtean glainne mì-shoilleir agus liostaichean gun chrios

Cairtean ceangail/obraichte le coltas glainne leth-shoilleir agus liostaichean grìd atharrachail; nuair a thathar a' suirgeadh orra, nochdaidh saighead bheag air an taobh dheas agus tha iad a' toirt taic do shoilleachadh ann an staid ghnìomhach.

## Prìomh phuingean ceangail

Can `Card(dom)` gus a cheangal, agus an uair sin, nuair a sheallaidh tu `init(item_li, index?)` ceanglaichean àbhaisteach, bidh a' bhrabhsair an urra ris an t-seòladh. Nuair a chuireas tu `onPick(item, index)` a-steach, bidh briogadh an toiseach ag atharrachadh an eileamaid a chaidh taghadh, agus an uair sin a' toirt an eileamaid thùsail agus an clàr-amais dhan ath-gluth gus an làimhseach an aplacaid air a' seòladh. Cleachd `setActive(-1)` gus an soilleireachadh a ghlanadh, agus can `unmount()` nuair a dh'fhàgas tu an duilleag.

## Eisimpleir cleachdaidh

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Co-phàirt lethbhreac le aon bhriogadh', '/Copy']], 0)
```

## Paramadairean agus às-tharraingean

- Tha `Card(dom, onPick?)` a' tilleadh `[init, setActive, unmount]`. Tha gach eileamaid na `[name, brief, href?]`. Nuair a leigidh `init` an clàr-amais seachad, cumaidh e an suidheachadh taghaidh a tha fhathast dligheach.
- Tha `cardOne(dom, name, brief, href, onTap)` air a às-tharraing le ainm: ceangail cairt aon agus till `unmount()`
- `.Card > .Name` a' gabhail leabhar-linnte flex ceartach le ath-eadarchoileachadh, gus leubhail staid a shealbhachadh ann an sèirbhe air an taobh aig an tiotal
- `.Card.Draft`: bearsan staid draighichte, a' cleachdadh frèamh damhaidh amber tana agus bun-làir glainne tana talmhach, airson eadar-dhealachadh a dhèanamh eadar nithean gun fhoillseachadh ann am modh leasachaidh
