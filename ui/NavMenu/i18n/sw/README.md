# NavMenu Menyu Responsivu ya Navigesheni ya Juu

Kwenye desktop inaonyesha viungo vya navigesheni vya kapsulu ya kioo kwa mstari (sehemu iliyowekwa inaonyesha mstari mawili wa `.A`), upana wa viewport `<= 700px` unajikinga kwenye kitufe cha hamburger cha duara, kubofya kinafungua navigesheni ya dirishisha la upande la `ui/Side`, na pia inaruhusu hidreshheni ya hatua kwa hatua ya orodha ya viungo vya HTML `<a>` zilizoundwa kwa kimakamu.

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

- Desktop `.NavList > .NavLink` na dirishisha la mobaili `.NavDrawer > .NavLink` zinashiriki hali ileile
- Hali ya kuwasha `.A` inatumia glassmorphism na mipaka mawili ya `3px double`
- Inaruhusu SSG uundaji wa awali na uundaji wa upande wa mteja wa Web
