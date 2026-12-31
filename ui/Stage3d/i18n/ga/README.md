# 3D Canvas agus Íomhá Chúlaithe Staiticiúil

De réir réamhshocraithe, tosaítear WebGPU go díreach, gan íomhá ionadaíochta a réamhshuíomh ná anáilse a shocrú. Ar an méid a leanas amháin: nuair a bhíonn laghdú ar éifeachtaí dinimiciúla, nuair nach bhfuil WebGPU ar fáil, nuair a theipeann ar thosnú nó ar dhreacht, agus nuair a chailltear an gléas — ceanglaítear `<img class="StageFallback">` go dinimiciúil ag JS, agus baintear amach é go huathoibríoch nuair a bhíonn an chéad fhráma curtha ar fáil.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: seoladh staiticiúil cúlaithe SVG a shroichtear trí `import` JS. Níl `::before` ná `--stage-image` á n-úsáid ag CSS a thuilleadh.

- `poseMake()`: Cruthaíonn staid anghluaiseach d'fhéacsamh an áit seo.
- `render(device, canvas, pose)`: Filleadh asinkrónach `[draw, stop, drop]`. Nuair nach féidir an samhladán a sheoladh, filleadh `draw(force, rect)` an luach `false`; is féidir le `drop()` ceangal téimhiúil léiriúcháin a scaoileadh le linn réimse ciúin.
- `animate(host, pose, frame, hide, connect)`: Ceanglaíonn an léimh tharbhach agus na nuachtaí, agus filleann sé feidhm glantacháin. Nuair a fhilleann `frame(force, rect, idle)` falsach, filleadh an frá seo `SKIP`; nuair a bhíonn frá ciúin, filleadh `STOP`; úsáidtear `hide?.()` chun athshocrú comhréireach a dhéanamh nuair a bhíonn agat ag fágail an fhuinneóin amhach, ag peáilíní nochtaithe, nó ag laghdú éifeachtaí gluaiseachta.
- `companion`: Canbhás comhchí roghnach (mar shampla [clár3d](../../../Word3d/i18n/zh/README.md)), a ghlacann `(device, host, pose)` ar ais agus a fhilleann `[sync, release, reset, connect, rest]` (is féidir leis an dá chuid deiridh a bheith ar ceal). Má bhaineann an canbhás comhchí droch-thorthaí amach, ní chuirfidh sé isteach ar an canbhás príomha.
- Ar an gcéad cheangal, má bhíonn laghdú ar éifeachtaí gluaiseachta ar siúl, ní iarraidh an comhpháirt an gléas, agus déanfaidh sé an t-úsáid a chur nuair a bheidh éifeachtaí gluiseachta ar ais againn. Nuair a bhíonn an gléas gan bhiachtach, nuair a tharlaíonn fadhb leagan amach, nuair a tharlaíonn fadhb léiriúcháin, nó nuair a chailleadh an gléas, coinnigh an léaráid staiticiúil, gan aon aiseachtairí amach.
- Filleann feidhm dhíghnéasaithe `unmount()`, agus fiú má dhéantar dhíghnéasú le linn an chéad cheangail, ní thosóidh an léimh a rith amach arís.

## Luchtáil an radhairc de réir mar is gá

Sa radharc den leathanach baile, iompórtáil `lazyStage` ó `Stage3d/lazy.js`. Cuir iompórtáil an phéintóra, an ghréasáin agus an shéidéir isteach i mmodúl an radhairc; glacfaidh an aschur réamhshocraithe coimeádán agus tabharfaidh sé fheidhm uaslódála mar fheidhm suiteála. Iompórtálann an radharc stíleanna leagan statacha go luath.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Mura soláthraíonn an brabhsálaí WebGPU nó má chuireann an t-úsáideoir laghdú éifeachtacha dinimiciúla ar feidhm, taispeántar an íomhá chúltaca amháin. Nuair a athchúplaítear na héifeachtaí dinimiciúla, tosófar ag luchtú an radhairc. Má theipeann ar an iontráil, coinneofar an íomhá chúltaca; ní thosóidh iontrálacha a chríochnaíonn tar éis an uaslódála an bheochan.
