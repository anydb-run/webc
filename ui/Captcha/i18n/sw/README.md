# Vidhoke vya kuchagua kwa mwanga

Kwa kutangaza kwa mpangilio wa juu, bofya kwa mfululizo michoro mitatu katika anga la nyota linalosogea. Bofya namba iliyowekwa alama ili kufuta bofya hiyo na zote zilizofuata; bofya kitufe cha kusasisha ili kubadilisha swali.

Endesha `webc add Captcha` ili kusakinisha kipengele, kisha utoe swali na matokeo ya uthibitishaji kupitia callback. Unapotumia backend ya [hix](https://crates.io/crates/hix), endesha moja kwa moja `webc add Captcha.hix`, tazama [Uunganishaji wa Vidhoke](https://webc.site/zh/ui/Captcha.hix).

## Uunganishaji wa kawaida

Baada ya kuanzisha ombi la tovuti nzima kwa kutumia [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` itachukua swali kiotomatiki, ifungue [Box](https://webc.site/zh/ui/Box), na kuanzisha upya ombi la awali kwa kutumia jibu. Ukurasa hautahitaji tena kuunda dirisha la pop-up wala kurekodi utendaji wa kutuma.

## Uunganishaji huru

Kuchukua swali na kutuma jibu ni hatua zote muhimu; kila uthibitishaji huanzishwa kwa kujitegemea.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Thamani zinazorudishwa na kuchukua swali na uthibitishaji

Callback zote mbili zinaweza kurudisha array moja kwa moja au kurudisha array hiyo hiyo kwa njia ya asinkroni. Vigezo thabiti vinagunduliwa kutoka `./ui/Captcha/_.js`.

- `load(signal)` hurudisha swali moja `[seed, round_li, width, height]`. `seed` ni utambulisho wa swali unaoletwa tena kama ilivyo wakati wa kutuma; upana na urefu hutumia pixel halisi za picha.
- `round_li` ina `[kind, hint_li, image]` kwa kila raundi. `kind` ya swali linalochaguliwa kwa kubofya ni `KIND_ICON` (nambari 1). `hint_li` huorodhesha SVG Blob kwa mpangilio wa bofya, na idadi ya bofya ni `hint_li.length`. `image` ni WebP Blob ya uhuishaji.
- `submit(seed, click_li, signal)` hupokea `[[x, y], ...]` ya viwianishi vya picha asili vilivyounganishwa kwa raundi. Ikiwa jibu ni sahihi, rudisha `[PASS]`. Ikiwa ni lisilo sahihi, rudisha `[RETRY]` ili kipengele kiite tena `load`; ikiwa hurudisha `[RETRY, next]`, swali linalofuata linaonyeshwa moja kwa moja. `next` ina muundo uleule wa kurudisha kama `load`.
- Ombi lenye hitilafu hutoa kosa; kipengele ambacho bado kimefungwa huchukua swali jingine baada ya sekunde 3. Callback zote mbili hupokea `AbortSignal`, na zinapofutwa huacha ombi linaloendelea.

## Ufungaji na dirisha la pop-up

- `mount(dom, onDone?, challenge?)` hurudisha utendaji wa kufuta. Baada ya kufanikiwa, `onDone()` huiitwa.
- `open(signal?, challenge?, dom?)` hufungua dirisha la pop-up lililoambatishwa; ikiwa linafanikiwa, hurudisha `true`, na ikiwa limefungwa au limekatizwa, hurudisha `false`. Unaweza kuipitisha swali lililopo na chombo maalumu cha dirisha la pop-up.
- Unapotumia uwekaji ndani, tumia `const unmount = mount(dom, onDone)`, kisha uite `unmount()` unapotoa ukurasa.
- Unapotumia uwekaji ndani pekee, unaweza pia kutumia export ya kawaida `Captcha(dom, load, submit, onDone?, challenge?)`, huku ukipitisha utendaji wa kuchukua swali na kutuma jibu kwa mpangilio huo huo.
- Kupitisha `challenge` iliyochunguzwa kunaweza kuruka hatua ya kwanza ya kuchukua swali.

## Onyesho la ndani

Onyesho hili hapakia faili tuli kutoka kwenye saraka ya `/captcha/` ya tovuti na kuendesha ndani ya Web Worker msimbo wa Rust unaoishirikiwa na seva. Mpangilio, uchoro wa chembechembe, uwekaji WebP wa uhuishaji na uthibitishaji wa bofya yote hufanywa ndani ya kivinjari, bila kuhitaji kuunganisha na API ya biashara.

Uwekaji ndani na dirisha la pop-up kila moja hudumia swali la sasa. Kusasisha hukabadilisha swali la zamani; jibu lisilo sahihi au swali lililopita muda huzalisha swali jipya. Kufunga dirisha la pop-up au kufuta kipengele huimaliza Worker husika.

Unaposasisha onyesho, endesha `./wasm.sh` na `bun tests/wasm.js` katika saraka ya `captcha_verify`, kisha nakili `captcha_verify.js` na `captcha_verify_bg.wasm` kutoka `npm/` hadi `public/captcha/` ya tovuti hii.

Unapounganisha rasmi, seva huzalisha swali na jibu la uthibitishaji, huku kivinjari kikiendesha moja kwa moja uhuishaji uliopokelewa. Kipengele hahesabu tena viwianishi vya picha asili isipokuwa kwa kuzingatia eneo la picha ya swali; ukubwepo au kubadilisha mstari hakujumuisha ukanda wa maelekezo katika nafasi ya bofya.
