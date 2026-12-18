# NavMenu reaktiivne ülemine navigatsioonimenüü

Töölaua versioonis kuvatakse horisontaalselt üksteisest sõltumatuid klaaskapsli kujulisi navigatsioonilinke (käsitletakse `Btn` komponenti `.BtnP` klassi, mis on sama kõrguse ja tekstuuri kui paremal asuv `.BtnC`; aktiivset elementi `.A` iseloomustab süvendatud varju efekt). Vaateakna laiusel `<= 700px` volditakse kokku ringikujuliseks hamburgerinupuks, mille klõpsamisel avaneb `ui/Side` külgmenüü. Toetatakse ka järkjärgulise hüdratatsiooni ja staatilise renderdamisega HTML `<a>` linkide loendit.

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

- Töölaua versiooni `.NavList > .NavLink.BtnP` ja mobiilse versiooni külgmenüü `.NavDrawer > .NavLink` jagavad sama olekut.
- Töölaua versiooni linkide stiil pärineb täielikult klassist `.BtnP`; lisaraame ei ole. Vasak serv joondub lehekülje sisu `.PageW` servaga, mistõttu negatiivset välisservat pole vaja.
- Toetab SSG eelrenderdamist ja veebikliendipoolset renderdamist
