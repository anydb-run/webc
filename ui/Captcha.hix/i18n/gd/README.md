# Cuingich caitpcha a-steach do chaidreachasan hix

Bidh cùl-taobh Rust [hix](https://crates.io/crates/hix) a' cleachdadh [hix_captcha](https://crates.io/crates/hix_captcha) gus caidreachasan caitpcha a phròiseas, le [captcha_verify](https://crates.io/crates/captcha_verify) a' cruthachadh cheistean agus a' dearbhadh. Bidh am frèam a' ruith `webc add Captcha.hix`, a' stàladh a' chom-phàirte caitpcha agus na caitheamhan lìonra aig an aon àm.

## Sealladh ionadail

Ann am pasgan `demo` de stòr Hix, cuir an gnìomh `./build.sh`, an uairsin cuir `PORT=18762 ./target/debug/hix_demo` air bhog. Bidh an sealladh eadar-ghnàthach air an duilleag seo a' faighinn ceistean fìor le `POST /captcha`, a' sealltainn meud an dealbh ceisteach agus meud WebP. Nuair a bhios gach puing air a bhrùthadh, cuir gairm air `todo.verify`, a' dearbhadh le Rust. Ma thig freagairt mhì-cheart, gheibh thu ceist ùr, agus chan atharraich dàta nan curaidhean.

Ma tha thu ag iarraidh dìreach eòlas a ghlacadh sa bhrobhsair, fosgail an sealladh dheth-lìon [Captcha](https://webc.site/zh/ui/Captcha).

## Suimheadh àbhaisteach an làraich

An dèidh `webc add api` a ruith, cuir gairm air [init(url)](https://webc.site/zh/ui/api). Tha `ui/Captcha.hix/default.js` ceangailte ris a' chòmhrag caitpcha mu thràth. Chan eil ach an gnìomh ceist fhaighinn a' cumail ris, agus bidh an t-atharraiche a' cur an fhreagairt air ais chun an RPC tùsail.

Bidh caidreachasan a dh'fheumas dearbhadh ann an sreang gu seachd. Cha dhèidh a' chòmhrag a fosgladh ach nuair a thig an t-ùine don chaidreachas làithreach, a' luchdadh a' chom-phàirte caitpcha, le `Load` air an sealltainn san eadar-ama. Chan eil caitpcha dhùisgte air a chur an àite ma thèid an caidreachas a chur dheth no am làrach a chur dheth.

## Caitpcha a chur an comas gu sònraichte

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Gabhail cheistean le làimh

Deasaich `ui/Captcha.hix/default.js`. Bidh `init(fetchChallenge)` a' clàradh gnìomh cheistean fhaighinn, a' tilleadh gnìomh dheth-chlàraidh. Gabhaidh `load(signal)` àbhaisteach `AbortSignal`, agus tilleidh e `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Taghadh sruth-solais

Aon chuairt le gach ceist gu àbhaisteach. Bidh a' chom-pàirt a' cur an WebP bheò a thillearn an t-sèrbhairidh sa bhrabhsair airson a chluich, a' sealltainn trì ìomhaighean-deirgse ann an ùine. Nuair a bhios an neach-cleachdaidh air na puingean uile a bhrùthadh, bidh an t-atharraiche a' codadh aithis na ceiste agus co-chomharran an dealbh tùsail mar fhreagairt, a' dèanamh an gnìomh làithreach a-rithist. Nuair a dh'atharraicheas a' cheist, bidh seòladh àicheil an fhidseiridh bheò is an dealbh-deirgse roimhe air an sgaoileadh.

## Toraidhean ghabhail cheistean agus cur a-steach

- Is e ceist dà-àireamhach hix a th' ann an corp-freagairt `POST /captcha`. Bidh an t-atharraiche a' còd-ghiorrachadh e mar `[seed, round_li, width, height]` agus ga chur gu [Captcha](https://webc.site/zh/ui/Captcha). Nuair a dh'fhailligheas an caidreachas, leagailtear mearachd.
- Bidh `send(answer)` a' dèanamh an RPC tùsail a-rithist leis an fhreagairt chòdichte. Nuair a nochdas caitpcha a-rithist, tilleadh e bitichean na ceiste; bheir slighe bheò aonaranach gu bheil feum air ceist ùr fhaighinn. Ma thilleas `true`, tha an t-ullachd caitpcha deiseil, agus bidh toradh gnìomhachais no mearachd an RPC tùsail fhathast a' ruighinn an ainmiche tùsail.
- Bidh a' chòmhrag a' fosgladh gu fèin-ghnìomhach nuair a gheibh a' chiad frèam de chaidreachas àbhaisteach no sreathaach `STATE_CAPTCHA`. Ma tha ceist ann mu thràth, seallas i dìreach; chan iarr e `POST https://api.example.com/v1/captcha` ach nuair a dhìtear ceist no nuair a bhrùthar aonadh ùrachaidh.
- Bidh an tagraidiche a' dèanamh an gnìomh tùsail a-rithist aonaranach, a' sgrìobhadh an fhreagairt ann an `extra_li` an corp-caidreachais, le seòrsa `EXTRA_CAPTCHA_ANSWER`. Cleachdaidh am freagairt dà-àireamhach gu dìreach, agus chan atharraich leudachain eile. Às dèidh freagairt mhì-cheart, atharraichear an ceist anns an aon chòmhrag. Nuair a dh'fheumas tu dearbhadh a choileanadh mus cuir thu caidreachas gnìomhachais, cuir gairm air `reqCap` no `streamCap`.
- Bidh caidreachasan ioma a' fosgladh còmhragan gu seachd, gach fear a' cur a fhreagairt a-steach. Nuair a dhùinas tu a' chòmhrag, crìochnaichidh an caidreachas co-fhreagrach le `AbortError`. Mus tèid thu eadar-làraich, cuir gairm air `unset()` gus a' chòmhrag a dhùnadh, an t-sreang a chur dheth, agus an suimheadh a chur dheth.
