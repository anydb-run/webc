# NavMenu Responsibong Menu ng Navigasyon sa Itaas

Sa desktop, ipinapakita nang pahalang ang magkakahiwalay na glass-capsule navigation link (ginagamit muli ang `.BtnP` ng `Btn`, na may parehong taas at texture sa `.BtnC` sa kanan; ang kasalukuyang item na `.A` ay tinutukoy sa pamamagitan ng inward shadow). Kapag ang lapad ng viewport ay `<= 700px`, awtomatiko itong nagiging bilog na hamburger button; kapag pinindot, lumalabas ang `ui/Side` side drawer navigation. Sinusuportahan din nito ang isang listahan ng HTML `<a>` link na may progressive hydration at static rendering.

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

- Ang `.NavList > .NavLink.BtnP` sa desktop at ang `.NavDrawer > .NavLink` sa mobile drawer ay nagbabahagi ng iisang state.
- Ang istilo ng mga link sa desktop ay ganap na nagmumula sa `.BtnP`, walang karagdagang outer frame; ang kaliwang gilid nito ay naka-align sa `.PageW` content ng pahina, kaya hindi na kailangan ng negative margin compensation.
- Sinusuportahan ang direktang paglabas mula sa SSG pre-rendering at Web client-side rendering
