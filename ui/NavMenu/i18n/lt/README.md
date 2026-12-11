# NavMenu – responsyvus viršutinis navigacijos meniu

Darbalaukyje horizontaliai rodomos stiklinės kapsulių formos navigacijos nuorodos (aktyvus elementas pabrėžiamas dvigubo kontūro šviesa `.A`); kai peržiūros platinis `<= 700px`, meniu automatiškai suskleidžiamas į apvalą „mėsainio" mygtuką, paspaudus kurį iššoka šoninis stalčių meniu `ui/Side`. Taip pat palaikomas progresyviai hidratuojamų statinio atvaizdavimo HTML `<a>` nuorodų sąrašas.

## Naudojimas

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Atvaizdavimas kliento pusėje
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Pradžia', '/zh/', true],
    ['Dokumentacija', '/zh/doc/dev', false],
    ['Komponentai', '/zh/ui/', false]
  ],
  document.body
)

// SSG statinis HTML progresyvi hidratacija (išsaugomos tiesiogiai išduodamos SEO skirtos <a> žymos)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Savybės

- Darbalaukyje `.NavList > .NavLink` ir mobiliuosiuose stalčiuose `.NavDrawer > .NavLink` naudojama ta pati būsena
- Aktyvioje būsenoje `.A` taikomas stiklinis dizainas su `3px double` dvigubos kraštinės tekstūra
- Palaikomas SSG išankstinis atvaizdavimas tiesioginiam išvedimui ir Web kliento pusės atvaizdavimas
