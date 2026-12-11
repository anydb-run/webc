# NavMenu responsiivinen yläosan navigointivalikko

Näytöllä navigointilinkit esitetään vaakasuunnassa lasimaisina kapseleina (aktiivisessa kohteessa on kaksinkertainen reunuskorostus `.A`). Kun näytön leveys on `<= 700px`, valikko taittuu automaattisesti pyöreäksi hampurilaispainikkeeksi, jonka napsauttaminen avaa `ui/Side`-sivulaadon navigoinnin. Se tukee myös HTML:n `<a>`-linkkiluettelon asteittaista hydratoitumista staattisessa renderöinnissä.

## Käyttö

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Asiakaspään renderöinti
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Etusivu', '/zh/', true],
    ['Dokumentaatio', '/zh/doc/dev', false],
    ['Komponentit', '/zh/ui/', false]
  ],
  document.body
)

// SSG:n staattinen HTML ja asteittainen hydratoituminen (säilyttää SEO:n kannalta suorat <a>-tagit)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Ominaisuudet

- Näytöllä `.NavList > .NavLink` ja mobiilin sivulaadossa `.NavDrawer > .NavLink` jakavat saman tilan
- Aktiivinen tila `.A` käyttää lasimaista ilmettä ja `3px double` -kaksinkertaista reunusta
- Tukee SSG:n esirenderöityä suoraa lähtöä ja web-asiakaspään renderöintiä
