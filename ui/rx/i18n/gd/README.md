# Containgeadh luachan freagairteach sònraichte agus fo-sgrìobhadhean às a dh'aindeoin

Containgeadh comharran freagairteach le gnìomhan glan gun eisimeileachdan, a' toirt seachad containgeadh staid, àireamhachadh às a dh'aindeoin agus ceangal buaidhean taobhach.

## Eisimpleir cleachdaidh

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eadar-aghaidhean a-mach

- `hook(replay = false)` a' tilleadh `[on, emit]`. Nuair a chlàraitear an aon ghairm-ais a-rithist, chan eil ach aon chlàradh a' tachairt. Nuair a bhios `replay` air, gheibh clàraichean ùra paramadairean an turais mu dheireadh sa bhad
- `val(init)`: Cruthaich luach freagairteach agus till `[get, set, sub]`; nuair nach atharraich an luach, thathar a' leigeil seachad fiosan gu fèin-ghluasadach tro `Object.is`
- `calc(dep_li, fn)`: Àireamh luach às a dh'aindeoin stèidhichte air liosta chomharran eisimeileachd, agus till `[get, unmount, sub]`
- `bind(src, fn)`: Ruit an cùl-gairm aon uair sa bhad agus fo-sgrìobh ri atharrachaidhean, agus till gnìomh airson an fo-sgrìobhadh a chur dheth

## Clàradh agus dì-chlàradh gairmean-ais roghnach

`setter(apply)` a' cruthachadh gnìomh clàraidh airson roghainn no buidheann de ghearman-ais a thèid a chur an àite còmhla, mar eisimpleir `let onError` agus `const setOnError = setter((fn) => (onError = fn))`. Nuair a thèid `setOnError(fn)` a ghairm, thilleas e an gnìomh dì-chlàraidh airson a' chlàraidh seo. Ma chuirear an aon ghnìomh an àite a-rithist, cha toir an seann ghnìomh dì-chlàraidh air falbh an clàradh ùr. Glanar `setOnError(null)` a' ghairm-ais. Nuair a chlàraitear iomadh paramadair, gheibh `apply` iad uile san dearbh òrdugh, agus nuair a thèid an dì-chlàradh, thèid am buidheann gu lèir a ghlanadh.

## Roghainnean airson gairm aon turas

`optionsNew(define, defaults)` cruthaich roghainnean neo-eisimeileach airson gach gluaisid. `define(update)` air ais a thilleadh seata de dhòighean roghainnean ainmichte, `update` nuas-chiùil an t-earnal làithreach is air ais a thilleadh e. Faic an cleachdadh aig [Rendering Markdown](https://webc.site/zh/ui/markdown).

## Craoladh thar tabaichean

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` a' cleachdadh `BroadcastChannel` tùsail a' bhrobhsair. Cuiridh `post(data)` teachdaireachdan chun nan eiseimplearan eile air an aon chanail leis an dearbh ainm agus an dearbh tùs. Cha ghabh an t-eiseimplear seo teachdaireachdan a chuir e fhèin. Thilleas `on(fn)` an gnìomh dì-cheangail, agus dùinidh `close()` an chanail.
