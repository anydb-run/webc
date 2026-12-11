# NavMenu – responsivni gornji navigacijski izbornik

Na stolnom prikazu vodoravno su postavljene navigacijske poveznice u staklenim kapsulama (trenutačno aktivna stavka ima dvostruki obrub s istaknutim sjajem `.A`); pri širini prikaznog prozora `<= 700px` automatski se sklapa u kružnu hamburger tipku, a njezinim klikom otvara se bočna ladica `ui/Side`. Podržava se i popis HTML `<a>` poveznica s postupnom hidratacijom pri statičkom renderiranju.

## Upotreba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klijentsko renderiranje
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Početna', '/zh/', true],
    ['Dokumentacija', '/zh/doc/dev', false],
    ['Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG statički HTML s postupnom hidratacijom (zadržava se izravan izlaz <a> tagova za SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Svojstva

- Stolna `.NavList > .NavLink` i mobilna ladica `.NavDrawer > .NavLink` dijele isti status
- Aktivni status `.A` koristi stakleni mimetički izgled i dvostruki okvir debljine `3px`
- Podržava izravan izlaz prethodno renderiran putem SSG-a te klijentsko renderiranje na webu
