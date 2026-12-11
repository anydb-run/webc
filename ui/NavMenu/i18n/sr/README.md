# NavMenu — responzivni gornji navigacioni meni

Na desktop prikazuje horizontalne navigacione linkove u staklenim kapsulama (aktivna stavka nosi istaknutu dvostruku konturu `.A`). Kada širina ekrana padne na `<= 700px`, automatski se skuplja u okruglo hamburgeto dugme; klikom se otvara bočni panel `ui/Side`, a podržava i progresivnu hidrataciju statički renderovanog HTML `<a>` popisa linkova.

## Upotreba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klijentski render
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Početna', '/zh/', true],
    ['Dokumentacija', '/zh/doc/dev', false],
    ['Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG statički HTML — progresivna hidratacija (čuva SEO <a> tagove)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funkcionalnosti

- Desktop `.NavList > .NavLink` i mobilni panel `.NavDrawer > .NavLink` dele isto stanje
- Aktivno stanje `.A` koristi stakleni (glassmorphism) izgled sa `3px double` dvostrukom ivicom
- Podržava SSG prerenderovan izlaz i web klijentski render
