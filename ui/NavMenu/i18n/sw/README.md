# NavMenu Menyu Responsivu ya Navigesheni ya Juu

Kwenye desktop, viungo vya kurejelea vya kapsuli za kioo vinavyojitenga na kuonyeshwa kwa mlalo (kwa kutumia tena `.BtnP` ya `Btn`, ikiwa na urefu na muundo sawa na `.BtnC` ya upande wa kulia, huku kipengele kilichochaguliwa `.A` kikiandikishwa kwa kivuli kilichozama); ukubwa wa dirisha la kuangalia ukiwa `<= 700px`, vinajikunja kiotomatiki kuwa kitufe cha hamburger cha mviringo, na ukikibofya, kimeko `ui/Side` ya upande hujitokeza; pia inasaidia orodha ya viungo vya HTML `<a>` zinazotengenezwa kimakinistatiki zenye uweshaji hatua kwa hatua.

## Matumizi

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Uundaji kwa upande wa mteja
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Mwanzo', '/zh/', true],
    ['Nakala', '/zh/doc/dev', false],
    ['Kijenzi', '/zh/ui/', false]
  ],
  document.body
)

// SSG hidreshheni ya hatua kwa hatua ya HTML statiki (inakumbusha tagi <a> zinazotolewa moja kwa moja kwa SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Sifa

- `.NavList > .NavLink.BtnP` ya desktop na `.NavDrawer > .NavLink` ya kimeko ya simu zinatumia hali moja.
- Muundo wa viungo vya desktop unatokana kabisa na `.BtnP`, bila fremu ya ziada; ukingo wa kushoto uko kwenye mstari mmoja na maudhui ya ukurasa `.PageW`, hivyo hakuna haja ya kurekebisha kwa margin hasi.
- Inaruhusu SSG uundaji wa awali na uundaji wa upande wa mteja wa Web
