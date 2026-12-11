# NavMenu reaktiivne ülemine navigatsioonimenüü

Töölaua ekraanil kuvatakse horisontaalselt klaasist kapsli kujul navigatsioonilinke (aktiivsele elemendile on lisatud topeltjoonega esiletõst `.A`); kui vaateakna laius on `<= 700px`, voltib menüü automaatselt ringikujuliseks hamburgerknopuks. Klõpsul avaneb `ui/Side` külgmine tõmmeakenavigatsioon. Toetab ka progressiivse hüdratatsiooniga staatiliselt renderdatud HTML-i `<a>`-linkide loendit.

## Kasutamine

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kliendipoolne renderdamine
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Avaleht', '/zh/', true],
    ['Dokumentatsioon', '/zh/doc/dev', false],
    ['Komponendid', '/zh/ui/', false]
  ],
  document.body
)

// SSG staatiline HTML ja progressiivne hüdratatsioon (säilitab SEO jaoks otse väljastatud <a>-sildid)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Omadused

- Töölaua `.NavList > .NavLink` ja mobiilse tõmmeakna `.NavDrawer > .NavLink` jagavad üht ja sama olekut
- Aktiivse oleku `.A` kujundus kasutab klaasist metafoori ja `3px double` topeltraami tekstuuriga
- Toetab SSG eelrenderdamist ja veebikliendipoolset renderdamist
