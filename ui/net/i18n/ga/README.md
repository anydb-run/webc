# Socraíonn tú iarratais suíomh

Rith `webc add net` chun an comhpháirt a shuiteáil, agus úsáid `init(url)` chun seoladh iarratais an tsuímh a chumrú.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Glacann `init(url)` le sreang URL iomlán HTTP nó HTTPS. Ba cheart bealach an iarratais tosú le `/` aonair, mar shampla `apiUrl('/user')`. Má thugtar glaoch air gan URL a chumrú, cuirfear earráid.
- Le `setFetch(fn)`, insítear feidhm iompair `(url, init) => Promise<Response>`. Cuirfidh `langFetch` ceannairí teanga leis roimh an seoladh.
- Glacann an callach in `setOnError(fn)` le seoladh an iarratais agus le cód stádais nó le réad earráide. Ní spreagfar an callach earráide má chuirtear stop leis go gníomhach.
- Nuair a fhágfar an suíomh, glaoigh ar `offError()` chun an callach a dhíchlárú, agus glaoigh ar `unset()` chun an nascadh URL a bhaint.

## Luachanna ar ais ó chomhéadan HTTP

Tugann `apiUrl(path)` string URL iomlán chomhcheangailte ar ais. Glacann na feidhmeanna iarratais seo a leanas go léir `(path, init?)`, agus iad ag iompar creidiúnais agus an cheannaire teanga reatha go huathoibríoch. Úsáid `await` chun an toradh a léamh.

- Tugann `fReq` an `Response` bunaidh ar ais, agus is féidir ceannairí an fhreagartha nó sruth a léamh uaidh.
- Tugann `fTxt` string téacs ar ais; má tá an t-ábhar folamh, tugtar string folamh ar ais.
- Tugann `fJson` luach JSON a d'aisghabhadh ar ais; má tá an t-ábhar folamh, tugtar `undefined` ar ais, agus má tá an fhoirméadú mícheart, cuirtear eisceacht aisghabhála.
- Tugann `fBin` `Uint8Array` ar ais, atá oiriúnach chun sonraí déagáin amhail cóid deimhnithe a léamh.
- Tugann `fRaw` `[status, bytes]` ar ais, is é sin an cód stádais uimhriúil agus `Uint8Array`. Seachnaíonn sé an tseiceáil chaighdeánach ar stádas HTTP agus an fheidhm aisghairme botúin; má tharlaíonn eisceacht líonra, cuirtear í ar ais go díreach.

Roinneann na ceithre fheidhm chéadacha an chuidiú botúin chéanna le `fReq`. Má theipeann ar iarratas líonra, cuirtear an botún bunaidh ar ais. Nuair atá stádas HTTP 2xx, 0, 301 nó 304, tugtar an freagra ar ais; i gcás stádais eile, spreagtar an fheidhm aisghairme botúin agus cuirtear an `Response` bunaidh ar ais.
