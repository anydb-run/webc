# Mwongozo wa Kuandika na Kukagua Makosa ya Onyesho

Kila kipengele kina maonyesho yake ya kujitegemea chini ya `ui/<Comp>/demo/`, bila kutegemea backend au njia ya awali, ili kurahisisha ukaguzi huru na ukaguzi wa otomatiki kupitia kivinjari.

## 1. Onyesha kanuni za uandishi (`ui/<Comp>/demo/`)

- Faili ya kuingilia `demo/_.js` inatoa funksi safi `(dom) => unmount`, ambayo inasafisha vipengele na usajili wa matukio wakati wa kuondoa.
- Muundo wa maonyesho uandikwe katika `demo/_.styl`; hairuhusiwi kuhamisha mipaka, mandhari au fremu zinazotumiwa kwa ajili ya maonyesho ndani ya `_.styl` ya kijenzi chenye kujitegemea.
- Ni marufuku kuandika `@import '../_.styl'` au `@import` inayovuka vipengele katika `demo/_.styl`; vipengele vya onesho na vipengele vinavyotegemewa vitalekezwa kupitia `import` ya JS.
- Tumia data bandia kuonyesha hali za msingi na mwingiliano wa kawaida, huku ukiepuka vipengele vinavyorudia na visivohitajika:
  - Usiandike tena majina ya vipengele, maelezo marefu, au vitufe vya kubadilisha lugha vya 「Kichina / Kiingereza」 ndani ya demo
  - Kipande cha juu cha tovuti tayari kimeunganishwa na [I18n](../../ui/I18n/); wakati wa kufanya jaribio la kijenzi kimoja kwa `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) itaunganisha kichaguzi cha lugha cha jumla kwenye kona ya juu kulia kiotomatiki
  - Vijenzi vya dirisha la pop-up (kama vile [Box](../../ui/Box/)) vinapaswa kuanzishwa kwa kubofya kitufe; usilifungue kiotomatiki wakati wa kuunganisha ili lisifunike ukurasa wote

## Amri za kujaribu ndani ya mfumo

- Zindua mapitio ya tovuti ya kuonyesha hifadhidata nzima:

```sh
bun dev
```

- Zindua maonyesho ya upya ya upatikanaji wa kijenzi kimoja (inaunga mkono HMR na masasisho ya joto ya vigezo):

```sh
bun dev Copy
```

- Tumia kufikia `http://127.0.0.1:3000` kupitia kivinjari (tumia `127.0.0.1` badala ya `localhost`).
- Baadada ya kuongeza au kufuta folda za vipengele ndani ya `ui/`, unahitaji kuanzisha upya `bun dev` ili kachia ya fahirisi ya folda itazame tena vipengele vyote.

## Orodha ya ukaguzi wa kivinjari

- Angalia kwenye konsoli na maombi ya mtandao ili kuhakikisha hakuna makosa ya 4xx/5xx wala hitilafu za skripti.
- Kwa upande wa desktop (`1280x800`) na wa simu (`390x844`), hakuna upeo wa ukanda wa kuteleza kwa mlalo.
- Vichapa, chaguo la kushusha, kufungua dirisha la pop-up, kufunga kwa Esc/uzio, maoni ya kunakili, kuchuja kwa utafutaji na kuzungumza kwa kibodi vyote vinaweza kufanyika kwa kawaida.
- Orodha ya kadi, sehemu za kuingiza, maboksi ya msimbo na mistari ya pembezoni ya vitufe vya ikoni zimeelekezwa sawa, bila maandishi kukandamizwa au kubadilisha mstari.
