# Cód ceartaithe a chur isteach do thacaíocht hix

Úsáideann cúlra Rust [hix](https://crates.io/crates/hix) an [hix_captcha](https://crates.io/crates/hix_captcha) chun iarratais cód ceartaithe a láimhseáil, agus úsáideann sé [captcha_verify](https://crates.io/crates/captcha_verify) chun ceisteanna a ghearraint agus a fhíorú. Ar an tosaigh, ritear `webc add Captcha.hix`, agus suiteáiltear comhpháirt an chóid cheartaithe agus spleáchas an líonra ag an am céanna.

## Léiriú áitiúil

Sa phortáil `demo` de stór Hix, ritear `./build.sh`, agus ansin `PORT=18762 ./target/debug/hix_demo`. Úsáideann an léiriú idirghníomhach ar an leathanach seo `POST /captcha` chun ceist fhíor a fháil, agus taispeánann sé toisí na híomhá ceiste agus méid WebP. Nuair a bheidh na pointí go léir roghnaithe, glactar le `todo.verify` agus déanann Rust an fíorú. Má dhéantar botún, gheofar ceist nua, agus fanfaidh sonraí na n-imeachtaí le déanamh mar an gcéanna.

Mura mian leat ach an t-eispéireas a thriail sa bhrabhsálaí, oscail an léiriú as líne de [Captcha](https://webc.site/zh/ui/Captcha).

## Socruithe réamhshocraithe don láithreán ar fad

Tar éis `webc add api` a rith, glactar le [init(url)](https://webc.site/zh/ui/api). Tá `ui/Captcha.hix/default.js` nascaithe cheana le pop-up an chóid cheartaithe. Níl sé ach freagrach as feidhm na gceist a shocrú; cuireann an t-aitheantas an freagra ar ais chuig an RPC bunaidh.

Cuirtear na hiarratais a bhfuil fíorú de dhíoth orthu i gcéim sa scuaine. Ní hoscraítear an pop-up agus ní lódáiltear comhpháirt an chóid cheartaithe go dtí go mbaineann sé leis an iarratas reatha; le linn an tréimhse sin, taispeántar `Load`. Má chuireann tú deireadh leis an iarratas nó má dhíshonraíonn tú an láithreán, ní chuirfear an cód ceartaithe atá éagobhsaí anois i bhfeidhm.

## Cód ceartaithe a ghníomhachtú ar leith

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Ceisteanna a shocrú go saincheaptha

Eagarthóirigh `ui/Captcha.hix/default.js`. Cláraíonn `init(fetchChallenge)` feidhm na gceist agus tugann sé ar ais feidhm díshonraithe. Glacann an `load(signal)` réamhshocraithe le `AbortSignal` agus tugann sé ar ais `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Roghnú trí shnáitheanna solais

De réir réamhshocraithe, tá aon bhabhta amháin ag gach ceist. Tugann an comhpháirt an WebP beochana a thugann an freastalaí ar ais go díreach don bhrabhsálaí lena seoladh, agus taispeántar trí chomharthaí leid i gceann ord. Nuair a bheidh an t-úsáideoir tar éis iad go léir a roghnú, déanann an t-aitheantas comhartha na ceiste agus comhordanáidí na híomhá bunaidh a chódú

## Toradh gábhála agus seolta

- Is ceist bhinary hix í corp an fhreagra do `POST /captcha`. Déanann an t-oriúnóir í a dhíchódú mar `[seed, round_li, width, height]` agus seoltar é chuig [Captcha](https://webc.site/zh/ui/Captcha). Nuair a theipeann ar an iarratas, toscaítear earráid.
- Déanann `send(answer)` iarracht eile ar an RPC bunaidh leis an bhfreagra códaithe. Nuair a mhairtear le captcha arís, fhilleann sí bithcheist; cialraíonn eangaileán bithreamhálainn folamh gá le cheist nua a ghabháil. Cialraíonn `true` a fhilleadh gur críochnaigh an próiseas captcha; faigheann an t-aitheiríoch tionscnaitheach bunaidh toradh gnó nó earráid an RPC bhunaidh fós.
- Oslóidtear fuinneog phópáis go huathoibríoch nuair a fhaightear `STATE_CAPTCHA` ar an gcéad fhráma d'iarratas gnáth nó d'iarratas sreabhach. Taispeántar ceist atá ann cheana go díreach; níl iarratas ar `POST https://api.example.com/v1/captcha` ach amháin nuair atá ceist ar iarraidh nó nuair a chliceáiltear nuashonrú.
- Déanann an t-aitheiríoch iarracht eile ar an glaoch bhunaidh go neamhspleách, agus scríobhtar an freagra isteach sa `extra_li` ar an gcorp iarratais, le cineál `EXTRA_CAPTCHA_ANSWER`. Úsáidtear binaire go díreach don fhreagra; fhanann leathnúí eile gan athrú. Tar éis freagra mícheart, athraítear an cheist sa phópás céanna. Nuair atá gá le dearú a dhéanamh sula seoltar iarratas gnó, glaoch ar `reqCap` nó `streamCap`.
- Oslóidtear iarratais ilghlaonna i dtriall, agus seolann gach ceann a fhreagra féin. Nuair a dhírtítear an phópás, críohtaíonn an t-iarratas comhfhreagrach le `AbortError`. Sula n-athraítear suíomh, glaoch ar `unset()` chun an phópás a dhírtú, an ciúinn a chanceláil, agus an chumraíocht a dhíghlactha.
