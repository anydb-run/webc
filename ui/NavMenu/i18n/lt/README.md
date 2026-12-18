# NavMenu – responsyvus viršutinis navigacijos meniu

Darbalaukio versijoje horizontaliai rodomos tarpusavyje nepriklausomos stiklinių kapsulių navigacijos nuorodos (perimamas `Btn` komponento `.BtnP` stilius, pagal aukštį ir tekstūrą atitinkantis dešinėje esantį `.BtnC`, o aktyvus elementas `.A` pažymimas įdubusiu šešėliu); kai ekrano plotis `<= 700px`, jos automatiškai suskleidžiamos į apvalą „hamburger" mygtuką, paspaudus kurį išsukamas `ui/Side` šoninis stalčius. Taip pat palaikomas su progresyviu hidratacijos procesu ir statiniu atvaizdavimu generuojamas HTML `<a>` nuorodų sąrašas.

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

- Darbalaukio versijos `.NavList > .NavLink.BtnP` ir mobiliosios versijos stalčiaus `.NavDrawer > .NavLink` dalijasi ta pačia būsena.
- Darbalaukio versijos nuorodų stilius visiškai grindžiamas `.BtnP` – papildomo rėmelio nėra, kairysis kraštas sutampa su puslapio turinio `.PageW` linija, todėl neigiamo išorinio atstumo kompensacijos nereikia.
- Palaikomas SSG išankstinis atvaizdavimas tiesioginiam išvedimui ir Web kliento pusės atvaizdavimas
