# Tracadh is Soilleireachadh Ancairean Sgrolaidh

Nisteoir-sgrolaidh aotrom, glan JS, a chuidicheas gus innleabhar an tiotal a tha air a leughadh an-dràsta taobh a-staigh an fhoirne no a' chonnairt-sgrolaidh obrachadh a-mach ann an àm fìor, a' stiùradh an clàr-innse taobhach gus soilleireachadh fèin-obrachail a dhèanamh; aig an aon àm, tha inneal-sgrùdaidh tiotalan fèin-obrachail `spyScan` rim faighinn cuideachd.

## Eisimpleir Cleachdaidh

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paramadairean is Às-tharraingean

- An às-tharraing bhunaiteach `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: bidh e a' niseadh tachartasan sgrolaidh `scroll_view`, nuair a dh'atharraicheas innleabhar an eileamaid a choinnicheas ris, thèid `onActive(idx, el)` a chur an gnìomh, thilleas e gnìomh glanaidh `unmount()`
- An às-tharraing ainmichte `spyScan(container, sel = 'h2[id], h3[id]')`: bidh e a' sgrùdadh eileamaidean tiotal le `id` taobh a-staigh a' chonnairt, thilleas e `[[id, text, level, el], ...]`
