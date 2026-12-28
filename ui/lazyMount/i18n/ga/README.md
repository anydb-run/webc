# Luchtaitheoir athdhéanta do mountáil asioncronach modúl

Nuair a luchtaítear, taispeántar [Load](../Load/) láithreach; ar theip, taispeántar cnaipe athdhéanaimh. Tar éis dífhostaithe, déantar neamhaird ar thorthaí déanaigh.

## Príomhphointí comhtháthaithe

Is iad an t-óstach agus `loader(signal)` na paraiméadair riachtanacha. Tugann an luchtaitheoir modúl ar ais; glacann feidhm réamhshocraithe an mhodúil an t-óstach agus is féidir léi feidhm dífhostaithe a thabhairt ar ais. Tar éis éirí an luchtaithe nó tar éis an cnaipe athdhéanaimh a thaispeáint, ritear an `onReady()` roghnach. Soláthraíonn `errTextGet()` an téacs athdhéanaimh. Tar éis an fheidhm dífhostaithe a ghairm, ní fhostófar modúl déanach arís.

## Sampla úsáide

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Theip ar an luchtú, cliceáil chun athdhéanamh'
)
```

## Paraiméadair agus luachanna ar ais

- `host`: an nód coimeádán do mountáil
- `loader`: feidhm luchtaithe modúil a thugann Promise ar ais `() => import(...)`, agus ní mór di aschur réamhshocraithe `(dom) => unmount` a bheith aici
- `onReady`: cúlchur roghnach críochnaithe (a tharlaíonn tar éis mountáil rathúil nó tar éis an cnaipe athdhéanta a thaispeáint)
- `errTextGet`: feidhm roghnach chun téacs teip a léamh `() => string`
- `unmount()` a thabhairt ar ais mar fheidhm glantacháin, lena stopaítear luchtuithe neamhiomlán agus a dhímountáiltear na radhairc fho-mhodúil atá mountáilte cheana féin

## Modúil agus sonraí a luchtú ag an am céanna

Taispeánann `lazyView(host, load, render, failed?, onReady?, target?)` staid feithimh i gcoimeádán ar leith. Le gach iarracht, cuirtear `AbortSignal` nua chuig `load`. Ar éirí, gairtear `render(result)`; is féidir léi feidhm glantacháin a thabhairt ar ais. Le cnaipe athdhéanaimh saincheaptha, cuir isteach `failed(button, host)`. Sainíonn `target` an nod a chomharthaíonn an staid ghnóthach.

Gairm `lazyDialog(card, load, render, failed?)` i bhfilleadh render de [Box](../Box/); cuirfear fócas láithreach ar an ndialóg agus curfaidh sé comhartha `aria-busy` air. Tabhair an fheidhm glantacháin a thugtar ar ais don dhiálóg, ionas gur féidir an t-iarratas a chanceláil nuair a dhúnfar é.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
