# A roinn teacsa a rèir facal is graifim

Tha clàr-ghrìthe is gluasad graifim-fhacaile a' co-roinne riaghailtean a roinn, a' gleidheadh falamhachd, comharran is suidheachaidhean anns an teacsa tùsail. Tha teacsa ceangailte freagarrach airson a shealltainn a rèir facal, agus tha comharran fuaime a chur ri chèile is eomaid freagarrach airson a shealltainn a rèir graifim.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Gabhaidh an dà fhunnsan an teacsa tùsail is comharra cainnt roghainneil, a' tilleadh toradh a roinn a dh'fhaodas a dh'fhoillseachadh. Tha `segment` anns gach roinn na snip den teacsa tùsail, agus tha `index` na shuidheachadh toisich. Gheibhear suidheachadh deireannach le `index + segment.length`, a ghabhas a chur gu `Range` nod teacsa gu dìreach. Nuair a thathar a' roinn a rèir facal, ghabhar `isWordLike` a leughadh gus faighinn a-maigh an robh e na fhacal.

Bidh teacsa falamh a' cruthachadh neoni roinnean. Nuair a tha an comharra cainnt falamh no mì-dhligheach, cleachdar cànain àbhaisteach an àrainn. Nuair a tha `Intl.Segmenter` a dhìth san àrainn, tilleadh `undefined`, agus bidh an duine a thagraas a' co-dhùnadh dreach eile mar dhleastanas. Mar eisimpleir, gnothach meud clò a' roinn lìnre a rèir còd-poinnt, gluasad facal-facaile a' roinn a rèir falamhachd, gus seachad a dhèanamh air teacsa ceangailte a bhriseadh.

Aig gach ìre mionaideachd, cleachdar dìreach roinnear a' chiad chànain a chleachd. Chan atharraich cunntas cainnt toradh a chaidh a thilleadh. Chan sgiobair a' chom-phàirt an teacsa tùsail; chan fheum glanadh.
