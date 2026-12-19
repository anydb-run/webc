# Kuunganisha msimbo wa uthibitishaji kwa maombi ya hix

Sehemu ya nyuma ya Rust ya [hix](https://crates.io/crates/hix) hutumia [hix_captcha](https://crates.io/crates/hix_captcha) kushughulikia maombi ya misimbo ya uthibitishaji, na kupitia [captcha_verify](https://crates.io/crates/captcha_verify) kuunda na kuthibitisha maswali. Sehemu ya mbele hutekeleza `webc add Captcha.hix`, ikisakinisha kwa wakati mmoja kipengele cha msimbo wa uthibitishaji na viambatisho vya mtandao.

## Onyesho la Ndani

Katika folda ya `demo` ya hifadhi ya Hix, tekeleza `./build.sh`, kishaendesha `PORT=18762 ./target/debug/hix_demo`. Onyesho la mwingiliano katika ukurasa huu hupata swali halisi kupitia `POST /captcha`, huonyesha ukubwa wa picha ya swali na ukubwa wa WebP. Baada ya kubonyeza vyote, itumike `todo.verify`, na Rust huthibitisha. Ikiwa jibu ni la kushindwa, swali jipya litanikwa, huku data ya kazi ikibaki bila kubadilika.

Ikiwa unataka tu kujaribu ndani ya kivinjari, fungua onyesho la nje ya mtandao la [Captcha](https://webc.site/zh/ui/Captcha).

## Mipangilio ya Chaguo-msingi ya Tovuti Nzima

Baada ya kutekeleza `webc add api`, itumie [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` tayari imeunganishwa na pop-up ya captcha. Inahusika tu na kusanidi kazi ya kuchukua swali; jibu linarejeshwa na adapteri kwa RPC ya asili.

Maombi yanayohitaji uthibitishaji huwekwa safuni mmoja baada ya mwingine. Pop-up hufunguliwa na kipengele cha captcha kikapishwa tu wakati wa ombi la sasa; wakati huo `Load` huonyeshwa. Ombi likifutwa au tovuti ikifungwa, captcha isiyotumika haiwekwi tena.

## Kuwezesha captcha pekee

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Kubinafsisha uchukuzi wa maswali

Hariri `ui/Captcha.hix/default.js`. `init(fetchChallenge)` husajili kazi ya kuchukua swali na kurejesha kazi ya kufuta usajili. `load(signal)` ya chaguo-msingi hupokea `AbortSignal` na kurejesha `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Kubofya miale

Kwa chaguo-msingi, kila swali huwa na raundi moja. Kipengele hutoa WebP ya uhuishaji iliyotoka kwa seva moja kwa moja kwa kivinjari ili iicheze, huku likionyesha alama tatu za vidokezo kwa mpangilio. Mtumiaji anapokidhi masharti yote ya kubofya, adapteri hufafanua utambulisho wa swali na viwianishi vya picha ya asili kuwa jibu, kisha hurudia kuita la sasa. Kubadilisha swali hutoa anwani za muda za picha za uhuishaji na vidokezo za awali.

## Matokeo ya kuchukua na kuwasilisha swali

- Mwili wa jibu la `POST /captcha` ni swali la hix katika umbo la binary. Adapteri huliifasili kuwa `[seed, round_li, width, height]` na kuipitisha kwa [Captcha](https://webc.site/zh/ui/Captcha). Ombi likishindwa, hitilafu hutozwa.
- `send(answer)` hurudia RPC ya asili kwa kutumia jibu lililofafanuliwa. Ikiwa captcha inakutana tena, inarejesha baiti za swali; orodha tupu ya baiti huonyesha kwamba swali linahitaji kuchukuliwa upya. Kurejesha `true` huonyesha kwamba mchakato wa captcha umekamilika; matokeo ya biashara ya RPC ya asili au hitilafu yake bado hupokelewa na mkitoa wa awali.
- Ombi la kawaida au la mtiririko linapopokea `STATE_CAPTCHA` katika fremu ya kwanza, pop-up hufunguliwa kiotomatiki. Swali tayari likiwaipo, linaonyeshwa moja kwa moja; swali likikosekana au mtumiaji anapobofya kufreeshi, ndipo ombi la `POST https://api.example.com/v1/captcha` linapowasilishwa.
- Mteja hurudia kuita la asili peke yake, akaandika jibu katika `extra_li` ya mwili wa ombi, kwa aina ya `EXTRA_CAPTCHA_ANSWER`. Jibu hutumiwa moja kwa moja katika umbo la binary; vipanuzi vingine haviundwi. Jibu likikosea, swali hubadilishwa ndani ya pop-up ile ile. Ikiwa uthibitishaji unahitajika kabla ya kutuma ombi la biashara, itumie `reqCap` au `streamCap`.
- Maombi mengi hufungua pop-up mmoja baada ya mwingine, na kila moja hutoa jibu lake. Pop-up inapofungwa, ombi linalolingana haimpishwa kwa `AbortError`. Kabla ya kubadilisha tovuti, itumie `unset()` kufunga pop-up, kufuta safu ya maombi na kufuta usanidi.
