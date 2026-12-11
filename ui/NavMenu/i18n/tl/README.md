# NavMenu Responsibong Menu ng Navigasyon sa Itaas

Sa desktop, ipinapakita nang pahalang ang mga glass-capsule na link sa navigasyon (ang kasalukuyang aktibong item ay may highlight na double-line border na `.A`); kapag ang lapad ng viewport ay `<= 700px`, awtomatikong nagiging pabilog na hamburger button; kapag pinindot, lumalabas ang `ui/Side` na side drawer para sa navigasyon; at sinusuportahan din ang listahan ng mga HTML `<a>` link na may progressive hydration para sa static rendering.

## Paggamit

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-side rendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Home', '/zh/', true],
    ['Dokumento', '/zh/doc/dev', false],
    ['Mga Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG static HTML na may progressive hydration (pinapanatili ang mga direktang inilabas na <a> tag para sa SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Mga Katangian

- Sa desktop, ang `.NavList > .NavLink` at sa mobile drawer ang `.NavDrawer > .NavLink` ay gumagamit ng iisang state
- Ang aktibong estado na `.A` ay gumagamit ng glassmorphism at `3px double` na double-border na texture
- Sinusuportahan ang direktang paglabas mula sa SSG pre-rendering at Web client-side rendering
