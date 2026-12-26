# Suidheachadh iarrtasan làraich

Nuair nach tèid ach iarrtasan HTTP a chur, ruith `webc add net` agus cleachd `init(url)` gus an làrach a shuidheachadh.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Gabhaidh `init(url)` ach sreath sheòlaidh iomlan HTTP no HTTPS. Airson gach iarrtas, cuir a-steach slighe a thòisicheas le aon `/` a-mhàin, mar eisimpleir `apiUrl('/user')`. Ma thèid a ghairm gun t-seòladh air a shuidheachadh, thèid mearachd a thogail.
- Tha `setFetch(fn)` a' cur a-steach fhunksainn iomlaid shònraichte `(url, init) => Promise<Response>`. Bidh `langFetch` a' cur ceann-lìn na cànan ris mus tèid a chur.
- Gabhaidh an t-ais-tharraing aig `setOnError(fn)` seòladh an iarrtais HTTP agus an còd-staid no an t-oibseact mearachd. Chan eil feum air luach a thilleadh. Chan eil cur às do ghnìomh a' brosnachadh an ais-tharraing mhearachd.

## Luachan tilleadh eadar-aghaidh HTTP

Tha `apiUrl(path)` a' tilleadh sreath sheòlaidh iomlan air a cho-chur. Gabhaidh gach fhunksainn iarrtais gu h-ìosal `(path, init?)`, agus mar àbhaist iad creideasan agus ceann-lìn na cànan làithreach a ghiùlan. Cleachd `await` gus an toradh a leughadh.

- Tha `fReq` a' tilleadh an `Response` thùsail; faodar a cheann-lìn no an sruth a leughadh.
- Tha `fTxt` a' tilleadh sreath teacsa; ma tha am prìomh chorp falamh, thèid sreath fhalamh a thilleadh.
- Tha `fJson` a' tilleadh luach JSON air a pharsadh; ma tha am prìomh chorp falamh, thèid `undefined` a thilleadh, agus ma tha an fhoirmle ceàrr, thèid easbhaidh pharsachaidh a thogail.
- Tha `fBin` a' tilleadh `Uint8Array`, a tha freagarrach airson dàta binèireach mar chòdan dearbhaidh a leughadh.
- Tha `fRaw` a' tilleadh `[status, bytes]`, is iad sin còd-staid àireamhach agus `Uint8Array`. Leigeas e seachad sgrùdadh coitcheann air staid HTTP agus an t-ais-tharraing mhearachd; ma thachras easbhaidh lìonraidh, thèid a thogail sa bhad.

Tha na ceithir chiad fhunksanan a' co-roinn làimhseachadh mearachdan `fReq`. Ma thèid iarrtas lìonraidh a dhùnadh le mearachd, thèig an easbhaidh thùsail a thogail. Ma tha staid HTTP 2xx, 0, 301 no 304, thèid an `Response` a thilleadh; ma tha e air choreigin eile, thèid an t-ais-tharraing mhearachd a bhrosnachadh agus an `Response` thùsail a thogail.
