# NavMenu Menyu Responsivu ya Navigesheni ya Juu

Kwenye desktop, viungo vya kurejelea vya kapsuli za kioo vilivyotengeneuliwa kwa mstari wa mlalo vinavyojitegemea (vikiweka tena `.BtnP` ya `Btn`, vikiwa na urefu na muundo sawa na `.BtnC` ya upande wa kulia; kipengele kilichochaguliwa `.A` huonyeshwa kwa kivuli kilichoingia ndani). Ukiwa wa skrini ukiwa `<= 700px`, huunjikwa kiotomatiki kuwa kitufe cha hamburger cha duara. Wakati wa kubofya kwa mara ya kwanza, huapakia kulingana na hitaji navigasheni ya ladha ya upande `ui/Side`, huku pia ikidhamini orodha ya viungo vya HTML `<a>` zinazotumia ujenzi wa kimiminika wa static hydration.

## Mambo muhimu ya kuunganisha

Ita `NavMenu(dom, pop_dom?, onPick?)` ili kuikabidhi; inarudisha `[init, setActive, unmount]`. Tumia `init(items, active?)` kuweka viungo na ukurasa uliochaguliwa kwa wakati mmoja; kila kipengele kinahitaji tu `[label, href]`. Ukurasa uliochaguliwa unaweza kupelekwa kama anwani ya kiungo au kama indeksi kuanzia 0; ikiwa haikutajwa, chaguo la awali hutumiwa tena. Kubadilisha tu ukurasa uliochaguliwa kunafanywa kwa `setActive(key)`.

Navigasheni ya desktop na ladha ya simu hutumia kwa pamoja `onPick(href, index, label)` ya hiari, bila kuhitaji thamani ya kurudisha. Baada ya kipeperushi kupitishwa, programu ndiyo inayoshughulikia kurudiwa. Kwa navigasheni ya kimiminika, tumia `navMenuHydrate` kuunganisha viungo vilivyopo; wakati wa kuondoa, ita kipeperushi cha usafishaji kilichorudishwa.

## Matumizi

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Uundaji kwa upande wa mteja
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Ukurasa wa mwanzo', '/zh/'],
  ['Maandishi', '/zh/doc/dev'],
  ['Vipengele', '/zh/ui/']
], '/zh/')

// SSG hidreshheni ya hatua kwa hatua ya HTML statiki (inakumbusha tagi <a> zinazotolewa moja kwa moja kwa SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Sifa

- `.NavList > .NavLink.BtnP` ya desktop na `.NavDrawer > .NavLink` ya kimeko ya simu zinatumia hali moja.
- Muundo wa viungo vya desktop unatokana kabisa na `.BtnP`, bila fremu ya ziada; ukingo wa kushoto uko kwenye mstari mmoja na maudhui ya ukurasa `.PageW`, hivyo hakuna haja ya kurekebisha kwa margin hasi.
- Inaruhusu SSG uundaji wa awali na uundaji wa upande wa mteja wa Web

## Vigezo na matoleo

- Mtoleo wa chaguo-msingi `NavMenu(dom, pop_dom = null, onPick = null)` unarudisha `[init, setActive, unmount]`. `pop_dom` ni chombo cha kuweka ladha ya simu; ikiwa haikutajwa, kiini cha menyu hutumiwa.
- `init(items, active = chaguo la awali)` huweka orodha ya viungo na kipengele kilichochaguliwa. Kila kipengele ni `[label, href]`, na `active` inaweza kupelekwa kama anwani ya kiungo au kama indeksi kuanzia sifuri.
- `setActive(indexOrHref)` huasili kipengele kilichochaguliwa na kufumba ladha ya simu. `onPick(href, index, label)` huzindukwa wakati wa kubofya kwenye desktop au kwenye ladha; kabla ya kuzinduka, kipengele kilichochaguliwa tayari kimeasiliwa na kurudiwa kwa kawaida kumefungiwa.
- Mtoelio wa kina jina `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: huchukua chaguo la `.NavMenu` lililotengenezwa mapema; `pop_dom` kwa chaguo-msingi ni kiini cha ukurasa. Inarudisha kipeperushi cha kuondoa. Ikiwa vitufe au orodha hazipo, inarudisha kipeperushi kisichofanya chochote.
