# Roghainn-luaidhe airson cairtean a shìoladh a-rèir tagh

Beò-ghabhail an roghainn-luaidhe `.TagFilter` a chaidh a dhèanamh air taobh a' chùis-loidhne (structar DOM de `ui/Select`) gu `Select` eadar-ghnàthach; às deidh taga a thaghadh, falaich `.TlCard` nach freagarraich taobh a-staigh a' scope, agus `.TlYear` gun chairtean faicsinneach.

## Prìomh phuingean ceangail

Thoir don `tagFilter(scope)` an noda-freumh a tha a’ gabhail a-steach an dà chuid am bàr sìolaidh agus cairt na loidhne-tìm. Chan eil buaidh aig an t-sìoladh ach air an t-soitheach sin. Ceanglaich e aon turas ris a’ phrìomh-bhàr agus aon turas ris an drathair; nuair a thèid a sgrios, gair na gnìomhan-glanaidh fa leth aca. Faodaidh an dàrna paramadair roghainneil luach an leubail a tha ri thaghadh bhon toiseach a shònrachadh; ma thèid fhàgail air falbh, thèid na leubail uile a thaghadh.

## Eisimpleir cleachdaidh

```js
// Tha an scope (air a dhèanamh air taobh a' chùis-loidhne no air a chluanachadh) a' gabhail a-steach .TagFilter agus .TlCard[data-tag]
const un = tagFilter(scope)
```

## Cunnraidhean

- Nòdan roghainn `.Opt[data-val]`; `data-val` falamh a' ciallachadh "uile"; `.OptTxt` a' toirt seachad ainm an taga, agus `.OptMeta` (rogainneil) a' toirt seachad àireamh nan artaiglean
- Tha cairtean `.TlCard[data-tag]` nan slugan taga air an sgaradh le spàs
- Thilleidh e feart unmount; faodar a ghairm a-rithist air susaint an drathaid a chaidh a chluanachadh, a' sìoladh gu neo-eisimeach
