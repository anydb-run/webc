# Sgùladh air briogadh taobh a-muigh eileamaid

Sgrùdaidh e tachartasan briogaidh air an duilleag; nuair nach eil am prìomh-àite briogaidh taobh a-staigh a' phuing-tùs shònraichte, thèid an gnìomh-air-ais a thionndadh, rud a tha freagarrach airson sreathan snàmh agus clàran-sìos a dhùnadh.

## Eisimpleir cleachdaidh

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paramadairean agus luachan tilleadh

- `root`：an eileamaid-còmhnaidh crìochnachaidh; cha tèid gnìomh-air-ais a thionndadh air ma thèid briogadh taobh a-staigh
- `fn(event)`：an gnìomh-air-ais a thèid a thionndadh nuair a thèid briogadh air raon taobh a-muigh
- Tilleas e gnìomh glanaidh air an sgùladh briogaidh coitcheann a thoirt air falbh
