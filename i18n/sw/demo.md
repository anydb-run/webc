# Mwongozo wa Kuandika na Kurekebisha Maonyesho

Kila kijenzi chakiwa na muundo wa kujiandikisha ndani ya `ui/<Comp>/demo/` wenye maonyesho yake binafsi, bila uhusiano wowote wa upande wa kazi ya kumbukumbi wala mifumo ya awali; inaongeza rufaa ya kufaa kwa lugha nyingi, kurahisisha urekebishaji wa kujitegemea na ukaguzi wa kiotomatiki kupitia kivinjari.

## 1. Kanuni za Kuandika Maonyesho (`ui/<Comp>/demo/`)

- Faili ya msongamano `demo/_.js` inaexporti funksi safi ya `(dom) => unmount`; wakati wa kufuta, tumia `$un([...], () => $rm(dom, wrap))` ili kufuta kijenzi, usajili wa `i18n` na sehemu za DOM.
- Maandishi ya maonyesho huandikwa katika `demo/i18n/zh/_.nt` na kusasishwa mahali pake kwa kutumia `$i18n` (ni marufuku kuweka maandishi ya asilia ya lugha moja kwa moja; pia si kuruhusiwa kutumia tena `_.nt` ya kijenzi lenyewe kinyume cha mipaka ikiwa `demo/i18n/` haipo).
- Kwa mpangilio wa vikosi vya jumla, chaguo kwanza ni kutumia tena [ui/_demo](../../ui/_demo/_.js) (kama vile `DemoRow`, `DemoCol`, `DemoMsg`); mitindo maalum ya maonyesho ya kijenzi huandikwa katika `demo/_.styl`. Ni marufuku kuhamisha nafasi, rangi ya mandharinyuma au fremu zilizotumiwa kwa maonyesho ndani ya `_.styl` ya kijenzi lenyewe.
- Ni marufuku kuandika `@import '../_.styl'` wala `@import` inayovuka vijenzi katika `demo/_.styl`; kijenzi kinachoonyeshwa na vijenzi vinavyotegemea vinapaswa kuingizwa kwa `import` ya JS.
- Tumia data ya mchanganyiko kuonyesha hali kuu na mwingiliano wa kawaida, ukiepuka vipengele vinavyorudia au vinavyozidi:
  - Usiandike tena jina la kijenzi, maelezo marefu au kitufe cha kubadilisha lugha «Kichina / Kiingereza» ndani ya demo.
  - Upau wa juu wa tovuti ya maonyesho tayari umefikisha [I18n](../../ui/I18n/); wakati wa kurekebisha kijenzi kimoja kwa `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) itaunganisha kiotomatiki kitufe cha kubadilisha lugha ya jumla kwenye kona ya juu ya kulia.
  - Vijenzi vya dirisha la pop-up (kama vile [Box](../../ui/Box/)) vinapaswa kufunguliwa kwa kubofya kitufe; visifunguliwi kiotomatiki mara tu vinapoungwa kisha vikafunika ukurasa wote.

## 2. Amri za Urekebishaji ndani ya Kompyuta

- Zindua maonyesho ya hifadhi nzima (inapong'oa au kubadilisha vijenzi au vigezo vya `ui/`, indeksi huundwa upya na kusasishwa kwa joto kiotomatiki):

```sh
bun dev
```

- Zindua maonyesho ya kijenzi kimoja kilichogawanywa (huunga HMR na kusasisha vigezo kwa joto):

```sh
bun dev Copy
```

- Tumia `http://127.0.0.1:3000` kwenye kivinjari (tumia `127.0.0.1` badala ya `localhost`).

## 3. Orodha ya Ukaguzi wa Kivinjari

- Angalia kama konsoli na maombi ya mtandao hayana makosa ya 4xx/5xx wala hitilafu za skripti.
- Kwenye kompyuta (`1280x800`) na simu (`390x844`), hapaswi kuwa na upau wa kuelea kwa mlalo unaozidi mipaka.
- Unapobadilisha lugha mbalimbali (kama Kichina / Kiingereza / Kijapani / Kiarabu kwa RTL), kichwa cha maonyesho, vitufe na maandishi ya hali vinapaswa kusasishwa mahali pake kwa wakati mmoja.
- Tabu, chaguo la kudhoofisha, kufungua pop-up, kufunga kwa Esc au jukwaa la kuziba, maoni ya kunakili, utafutaji na kuchuja, pamoja na kuzunguka kwa kibodi — vyote vinapaswa kufanya kazi kawaida.
- Orodha za kadi, sehemu za kuingiza, maboksi ya msimbo na vitufe vya picha vinapaswa kuwa na mipaka iliyolingana, bila maandishi kukandamizwa au kugeuka safu.
