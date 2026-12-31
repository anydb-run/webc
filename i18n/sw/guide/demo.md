# Mwongozo wa kuandika na kurekebisha maonyesho

Kila kijenzi kina maonyesho yake ya kujitegemea ndani ya `ui/<Comp>/demo/`, bila mnyororo wowote wa mbele wa backend wala mahitaji ya uendeshaji wa lugha nyingi, ili kurahisisha urekebishaji huru na ukaguzi wa otomatiki kupitia kivinjari.

## 1. Kanuni za kuandika maonyesho (`ui/<Comp>/demo/`)

- Faili ya kuingilia `demo/_.js` inatoa funksi safi `(dom) => unmount`; wakati wa kuondoa, tumia `$unRoot(wrap, [...])` ili kufuta kijenzi, usajili wa `i18n` na viungo vya DOM.
- Maandishi ya maonyesho huandikwa katika `demo/i18n/zh/_.nt` na kusasishwa mahali pake kwa kutumia `$i18n` (ni marufuku kutumia mfululizo wa lugha ya asili ulioandikwa moja kwa moja, na pia si kuruhusiwa kutumia `_.nt` ya kijenzi lenyewe katika sehemu nyingine ikiwa `demo/i18n/` haipo).
- Kwa mpangilio wa vyombo vya jumla, kipaumbele ni kutumia tena [ui/_demo](../../../ui/_demo/_.js) (kama vile `DemoRow`, `DemoCol` na `DemoMsg`); mitindo maalumu ya maonyesho ya kijenzi huandikwa katika `demo/_.styl`. Ni marufuku kuandika upya umbali, mandhari au fremu zinazotumiwa kwa ajili ya maonyesho ndani ya `_.styl` ya kijenzi lenyewe.
- Ni marufuku kuandika `@import '../_.styl'` au `@import` inayovuka vijenzi katika `demo/_.styl`; kijenzi kinachoonyeshwa na vijenzi vinavyohitajika vinapaswa kuingizwa kwa kutumia `import` ya JS.
- Tumia data bandia kuonyesha hali kuu na mwingiliano wa kawaida, huku ukiepuka vipengele vinavyorudia na visivohitajika:
  - Usiandike tena jina la kijenzi, maelezo marefu au kitufe cha kubadilisha kati ya 「Kichina / Kiingereza」 ndani ya demo
  - Upau wa juu wa tovuti ya maonyesho tayari umeunganishwa na [I18n](../../../ui/I18n/); wakati wa kurekebisha kijenzi kimoja kwa kutumia `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) itaunganisha kiotomatiki kichaguzi cha lugha cha jumla katika kona ya juu kulia
  - Vijenzi vya dirisha la modal (kama vile [Box](../../../ui/Box/)) vinapaswa kufunguliwa kwa kubofya kitufe; visifunguliwe kiotomatiki wakati wa kuunganishwa hadi vizibe ukurasa mzima

## 2. Amri za urekebishaji wa ndani

- Zindua maonyesho ya kamili ya maktaba (inapojengwa upya fahirisi na kusasisha kwa joto wakati wa kuongeza au kubadilisha vijenzi au viambato katika `ui/`):

```sh
bun dev
```

- Zindua maonyesho ya kujitegemea ya kijenzi kimoja (inaunga mkono HMR na kusasisha viambato kwa joto):

```sh
bun dev Copy
```

- Tumia `http://127.0.0.1:3000` kwenye kivinjari (tumia `127.0.0.1` badala ya `localhost`).

## 3. Orodha ya ukaguzi wa kivinjari

- Angalia kama konsoli na maombi ya mtandao hayana makosa ya 4xx/5xx wala hitilafu za skripti.
- Kwa vifaa vya mezani (`1280x800`) na vya simu (`390x844`), hapaswi kuwa na upau wa kuelea kushoto na kulia wala kupindukia.
- Wakati wa kubadilisha lugha tofauti (kama Kichina / Kiingereza / Kijapani / Kiarabu RTL), kichwa cha maonyesho, vitufe na maandishi ya hali vinapaswa kusasishwa mahali pake na kwa ulinganifu.
- Tabu, chaguo la kushusha, kufungua pop-up, kufunga kwa Esc au jukwaa, maoni ya kuiga, kuchuja kwa utafutaji na kuzunguka kwa kibodi vyote vinapaswa kufanya kazi kawaida.
- Orodha ya kadi, sehemu ya kuingiza, kisanduku cha msimbo na vitufe vya ikoni vinapaswa kuwa na mipaka iliyolingana, bila maandishi kukandamizwa au kugeuka safu.
