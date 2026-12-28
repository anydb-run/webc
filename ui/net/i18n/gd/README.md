# Suidheachadh iarrtasan làraich

Ruit `webc add net` gus an co-phàirt a stàladh, agus cleachd `init(url)` gus seòladh iarrtais an làraich a chur air dòigh.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Gabhaidh `init(url)` ris an sreath URL HTTP no HTTPS iomlan. Bu chòir slighe an iarrtais tòiseachadh le aon `/`, mar eisimpleir `apiUrl('/user')`. Ma thèid a ghairm gun URL air a chur air dòigh, thèid mearachd a thogail.
- Cuiridh `setFetch(fn)` gnìomh còmhdhail `(url, init) => Promise<Response>` a-steach. Cuiridh `langFetch` ceann-lìn na cànan ris mus tèid a chur.
- Gabhaidh ais-tharraing `setOnError(fn)` seòladh an iarrtais, còd-staid no nì-mhearachd. Chan eil stad a chur gu proghramach a' cur an ais-tharraing mhearachd air bhog.
- Nuair a dh'fhàgas tu an làrach, gairm `offError()` gus an ais-tharraing a chur às, agus gairm `unset()` gus an ceangal seòlaidh a leig às.

## Luachan tilleadh eadar-aghaidh HTTP

Tha `apiUrl(path)` a' tilleadh sreath sheòlaidh iomlan air a cho-chur. Gabhaidh gach fhunksainn iarrtais gu h-ìosal `(path, init?)`, agus mar àbhaist iad creideasan agus ceann-lìn na cànan làithreach a ghiùlan. Cleachd `await` gus an toradh a leughadh.

- Tha `fReq` a' tilleadh an `Response` thùsail; faodar a cheann-lìn no an sruth a leughadh.
- Tha `fTxt` a' tilleadh sreath teacsa; ma tha am prìomh chorp falamh, thèid sreath fhalamh a thilleadh.
- Tha `fJson` a' tilleadh luach JSON air a pharsadh; ma tha am prìomh chorp falamh, thèid `undefined` a thilleadh, agus ma tha an fhoirmle ceàrr, thèid easbhaidh pharsachaidh a thogail.
- Tha `fBin` a' tilleadh `Uint8Array`, a tha freagarrach airson dàta binèireach mar chòdan dearbhaidh a leughadh.
- Tha `fRaw` a' tilleadh `[status, bytes]`, is iad sin còd-staid àireamhach agus `Uint8Array`. Leigeas e seachad sgrùdadh coitcheann air staid HTTP agus an t-ais-tharraing mhearachd; ma thachras easbhaidh lìonraidh, thèid a thogail sa bhad.

Tha na ceithir chiad fhunksanan a' co-roinn làimhseachadh mearachdan `fReq`. Ma thèid iarrtas lìonraidh a dhùnadh le mearachd, thèig an easbhaidh thùsail a thogail. Ma tha staid HTTP 2xx, 0, 301 no 304, thèid an `Response` a thilleadh; ma tha e air choreigin eile, thèid an t-ais-tharraing mhearachd a bhrosnachadh agus an `Response` thùsail a thogail.
