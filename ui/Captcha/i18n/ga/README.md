# Comhaontaithe: cliceáil ar phointí solais

De réir na hord a mhínítear thuas, cliceáil ar na trí fhoirm i gceannas laistigh den neaimb shreabhánach. Cliceáil ar uimhir a marcáiltear cheana chun an chliceáil sin agus cliceálacha ina dhiaidh a aisghairm; cliceáil ar an gcnaipe athnuachana chun cheist eile a fháil.

Rith `webc add Captcha` chun an chomhpháirt a shuiteáil; soláthraítear na ceisteanna agus toradh an fhíoraithigh trí chúlghairm. Nuair a úsáidtear an taobh thiar [hix](https://crates.io/crates/hix), rith `webc add Captcha.hix` go díreach; féach [Integráil an chomhaontaithe](https://webc.site/zh/ui/Captcha.hix).

## Integráil réamhshocraithe

Tar éis iarratas don láithreán iomlán a thionscnamh le [api](https://webc.site/zh/ui/api), glacfaidh `Captcha.hix/default.js` ceist go huathoibríoch, oscailfidh sé [Box](https://webc.site/zh/ui/Box) agus déanfaidh sé an t-iarratas bunaidh a athdhéanamh leis an bhfreagra. Ní gá don leathanach fuinneog pop-up a chruthú ná feidhm seolta a chlárú a thuilleadh.

## Integráil neamhspleách

Is gníomhaíochtaí riachtanacha iad ceist a fháil agus í a chur isteach; tionscnaítear gach fíorú go neamhspleách.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Luachanna ar ais ó fháil cheisteanna agus ó fhíoriú

Is féidir leis an dá chúlghairm t-earraí a thabhairt ar ais go díreach nó, go neamhshioncronach, an t-earraí céanna a thabhairt ar ais. Importáiltear na tairisigh ó `./ui/Captcha/_.js`.

- Tugann `load(signal)` ceist ar ais `[seed, round_li, width, height]`. Is é `seed` an t-aitheantas ceiste a thugtar ar ais gan athrú nuair a chuirtear isteach; úsáidtear piocsail bhuníomha don leithead agus don airde.
- I `round_li`, tá gach babhta mar `[kind, hint_li, image]`. I gcás ceist chliceála, is é `KIND_ICON` (uimhir 1) an `kind`. Tá `hint_li` eagraithe de réir ord na gcliceálacha agus áiríonn sé blobanna SVG; is é `hint_li.length` líon na gcliceálacha. Is blob WebP beochana é `image`.
- Glacann `submit(seed, click_li, signal)` le comhordanáidí buníomha comhcheangailte de réir bhabhta `[[x, y], ...]`. Má fhreagraítear ceart, tugtar `[PASS]` ar ais. Má thugtar `[RETRY]` ar ais mar gheall ar fhreagra mícheart, glaochainn an chomhpháirt ar `load` arís; má thugtar `[RETRY, next]` ar ais, taispeánfar an cheist eile seo chéile go díreach. Tá formáid `next` mar an gcéanna le formáid `load`.
- Má tharlaíonn eisceacht le hiarratas, scaoiltear earráid; má tá an chomhpháirt fós nasctha, fanfaidh sí trí shoicind sula nglacfaidh sí ceist nua. Glacann an dá chúlghairm `AbortSignal`; nuair a dhíshuiteáiltear an chomhpháirt, cuirtear deireadh leis an iarratas reatha.

## Nasctha agus fuinneoga pop-up

- Tugann `mount(dom, onDone?, challenge?)` feidhm dhíshuiteála ar ais. Tar éis don fhíoriú críochnú, glaoitear ar `onDone()`.
- Oscailleann `open(signal?, challenge?, dom?)` an fhuinneog pop-up nasctha; má éiríonn leis an bhfíoriú, tugtar `true` ar ais, agus má dhúnann nó má chuireann deireadh leis, tugtar `false` ar ais. Is féidir ceist atá ann cheana agus comhchóras sonraithe don fhuinneog a thabhairt isteach.
- I gcás leibhe, úsáid `const unmount = mount(dom, onDone)`; agus tú ag fágáil an leathanaigh, glaoigh ar `unmount()`.
- Mura bhfuil gá ach le leibhiú, is féidir an aschur réamhshocraithe `Captcha(dom, load, submit, onDone?, challenge?)` a úsáid freisin; tabhair na feidhmeanna fála agus seolta isteach de réir suímh.
- Le `challenge` atá déchódaithe cheana a thabhairt isteach, is féidir an chéad fháil cheiste a scipeáil.

## Léiriú áitiúil

Glacann an léiriú comhaid statacha ó chomhadar `/captcha/` an láithreáin agus rithíonn sé an chód Rust a roinntear leis an bhfreastalaí laistigh de Web Worker. Déantar an leagan amach, an tsiúbal cáithníní, an códú WebP beochana agus an fíorú cliceála go léir sa bhrabhsálaí, gan gá le comhéadan gnó a nascadh.

Tá an cheist reatha ag gach ceann de an leibhiú agus an pop-up. Nuair a athnuachanfar, cuirtear ceist nua in áit na seancheiste; má thugtar freagra mícheart nó má théann an cheist in éag, gineann sé ceist nua. Má dhúnann tú an pop-up nó má dhíshuiteáiltear an chomhpháirt, cuirtear deireadh leis an gComhoibrí comhfhreagrach.

Agus an léiriú á nuashonrú, rith `./wasm.sh` agus `bun tests/wasm.js` sa chomhadar `captcha_verify`, agus cóipeáil `captcha_verify.js` agus `captcha_verify_bg.wasm` ó `npm/` go `public/captcha/` an láithreáin i gcéile.

I n-teacht foirmiúil, gineann an taobh thiar na ceisteanna agus an fhreagra fíoraithe, agus seinnfidh an brabhsálaí an bheochana a fhaigheann sé go díreach. Ní dhéanann an chomhpháirt ach na comhordanáidí buníomha a ríomh bunaithe ar réigiún íomhá na ceiste; ní áirítear an barra leideanna i suíomh na gcliceálacha nuair a athraítear an scála nó nuair a athraíonn líne.
