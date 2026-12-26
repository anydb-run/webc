# Coinníleoir luach freagrúil simplí agus fógraíochtaí díorthaithe

Coinníleoir comharthaí freagrúla glanfheidhme gan aon spleáchas, a sholáthraíonn coinníleoir stádais, ríomhanna díorthaithe agus nascadh éifeachtaí taobh.

## Samplaí úsáide

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Comhéadain easpórtáilte

- Aisíonn `hook(replay = false)` `[on, emit]`. Nuair a shíntear an callach céanna arís, ní chláraítear ach uair amháin é. Nuair a chuirtear `replay` ar siúl, gheobhaidh sínteoirí nua na paraiméadair ón deireanach a thugadh láithreach
- `val(init)`: Cruthaíonn luach freagrúil agus tabhairtear ar ais `[get, set, sub]`; nuair nach n-athraíonn an luach, seachnaítear fógraí go huathoibríoch trí `Object.is`
- `calc(dep_li, fn)`: Ríomhann luach díorthaithe bunaithe ar liosta comharthaí spleáchais, agus tabhairtear ar ais `[get, unmount, sub]`
- `bind(src, fn)`: Riteann an cúlbhriseadh uair amháin láithreach agus foscróitear athruithe; tabhairtear ar ais an fheidhm chun an fógraíocht a chur deireadh léi

## Clárú agus díchlárú callacha roghnacha

Cruthaíonn `setter(apply)` feidhm clárúcháin do rogha nó do ghrúpa callach a chuirtear in ionad a chéile, mar shampla `let onError` agus `const setOnError = setter((fn) => (onError = fn))`. Nuair a ghlaoitear `setOnError(fn)`, aisíonn sé an fheidhm díchlárúcháin don chlárúchán seo. Nuair a shocraítear an fheidhm chéanna arís, ní dhéanann an fheidhm díchlárúcháin shaibhne éifeacht ar an gclárúchán nua. Glanann `setOnError(null)` an callach. I gcás clárúcháin ilpharaiméadair, ghlacann `apply` gach paraiméadair san ord bunaidh, agus glantar an grúpa ar fad nuair a dhíchláraítear.

## Roghanna do ghlaonacha aonair

Cruthaíonn `optionsNew(define, defaults)` roghanna neamhspleácha do gach glao. Tugann `define(update)` grúpa modhanna socrúcháin ainmnithe; nuashonraíonn `update` an tsamhail reatha agus aisíonn sí í. Féach ar [Tiontú Markdown](https://webc.site/zh/ui/markdown) le haghaidh úsáide.

## Craoladh idir cluaisíní

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

Úsáideann `bc(name)` an `BroadcastChannel` dúchasach sa bhrabhsálaí. Seolann `post(data)` teachtaireacht chuig samhlacha eile ar an gcomhfhoinse agus ar an gcomhainm. Ní ghlacann an tsamhail seo le teachtaireachtaí a sheolann sí féin. Tugann `on(fn)` feidhm dhícheangail ar ais, agus dúnann `close()` an chanéal.
