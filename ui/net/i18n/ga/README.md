# Socraíonn tú iarratais suíomh

Nuair nach seoltar ach iarratais HTTP, rith `webc add net` agus socraigh an suíomh le `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Ní ghlacann `init(url)` ach le string URL iomlán HTTP nó HTTPS. I ngach iarratas, seoladh anseo a thosaíonn le `/` amháin, mar shampla `apiUrl('/user')`. Má thugtar glao nuair nach bhfuil URL socraithe, cuirfear botún.
- Cuirtear feidhm iompair saincheaptha `(url, init) => Promise<Response>` isteach le `setFetch(fn)`. Cuirtear ceannairí teanga leis ag `langFetch` sula seoltar iarratas.
- Faigheann an fheidhm aisghairme ó `setOnError(fn)` seoladh an iarratais HTTP agus an cód stádais nó an réad botúin. Ní gá luach a thabhairt ar ais. Ní spreagann briseadh gníomhach an fheidhm aisghairme botúin.

## Luachanna ar ais ó chomhéadan HTTP

Tugann `apiUrl(path)` string URL iomlán chomhcheangailte ar ais. Glacann na feidhmeanna iarratais seo a leanas go léir `(path, init?)`, agus iad ag iompar creidiúnais agus an cheannaire teanga reatha go huathoibríoch. Úsáid `await` chun an toradh a léamh.

- Tugann `fReq` an `Response` bunaidh ar ais, agus is féidir ceannairí an fhreagartha nó sruth a léamh uaidh.
- Tugann `fTxt` string téacs ar ais; má tá an t-ábhar folamh, tugtar string folamh ar ais.
- Tugann `fJson` luach JSON a d'aisghabhadh ar ais; má tá an t-ábhar folamh, tugtar `undefined` ar ais, agus má tá an fhoirméadú mícheart, cuirtear eisceacht aisghabhála.
- Tugann `fBin` `Uint8Array` ar ais, atá oiriúnach chun sonraí déagáin amhail cóid deimhnithe a léamh.
- Tugann `fRaw` `[status, bytes]` ar ais, is é sin an cód stádais uimhriúil agus `Uint8Array`. Seachnaíonn sé an tseiceáil chaighdeánach ar stádas HTTP agus an fheidhm aisghairme botúin; má tharlaíonn eisceacht líonra, cuirtear í ar ais go díreach.

Roinneann na ceithre fheidhm chéadacha an chuidiú botúin chéanna le `fReq`. Má theipeann ar iarratas líonra, cuirtear an botún bunaidh ar ais. Nuair atá stádas HTTP 2xx, 0, 301 nó 304, tugtar an freagra ar ais; i gcás stádais eile, spreagtar an fheidhm aisghairme botúin agus cuirtear an `Response` bunaidh ar ais.
