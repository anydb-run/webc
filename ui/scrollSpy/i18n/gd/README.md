# Tracadh is Soilleireachadh Ancairean Sgrolaidh

Nisteoir-sgrolaidh aotrom, glan JS, a chuidicheas gus innleabhar an tiotal a tha air a leughadh an-dràsta taobh a-staigh an fhoirne no a' chonnairt-sgrolaidh obrachadh a-mach ann an àm fìor, a' stiùradh an clàr-innse taobhach gus soilleireachadh fèin-obrachail a dhèanamh; aig an aon àm, tha inneal-sgrùdaidh tiotalan fèin-obrachail `spyScan` rim faighinn cuideachd.

## Puingean ceangal

Thoir a-steach na nódan tiotalaichean ann an òrdugh leughaidh agus `onActive(index, el)`. Nuair a thèid an ceangal, co-òrdaich an nód làithreach sa bhad; às dèidh sin, cha tèid an call-back a chur an gnìomh ach nuair a dh'atharraicheas an nód gnìomhach. Às dèidh an corpa a thogail a-rithist, briseadh an luchd-cluaise seann an toiseach, an uair sin ceangail a-rithist le liosta nan tiotalaichean ùr.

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

- Mar àbhaist, tha `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` air a thoirt a-mach: tha `target_li` stèidhichte mar array de dh’eileamaidean, ag èisteachd ri tachartas sgrolaidh `scroll_view`, agus nuair a dh’atharraicheas an t-àireamh-sreatha den eileamaid a tha air a ghlacadh, thèid `onActive(idx, el)` a ghairm; thèid gnìomh glanaidh `unmount()` a thoirt air ais.
- An às-tharraing ainmichte `spyScan(container, sel = 'h2[id], h3[id]')`: bidh e a' sgrùdadh eileamaidean tiotal le `id` taobh a-staigh a' chonnairt, thilleas e `[[id, text, level, el], ...]`
