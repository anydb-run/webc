# NavMenu responsiivinen yläosan navigointivalikko

Työpöytänäytössä näytetään vaakasuunnassa toisistaan riippumattomia lasikapselimuotoisia navigointilinkkejä (käytetään uudelleen `Btn`:n `.BtnP`-tyyliä, joka on saman korkuinen ja saman tuntuinen kuin oikealla oleva `.BtnC`, aktiivinen kohta `.A` erotetaan sisäänpäin painuneella varjostuksella). Näyttöleveyden ollessa `<= 700px` linkit taitetaan automaattisesti pyöreäksi hampurilaispainikkeeksi, jonka napsauttaminen avaa `ui/Side`-sivulaatikon. Ratkaisu tukee myös HTML:n `<a>`-linkkiluetteloiden asteittain hydratoituvaa staattista renderöintiä.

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

- Työpöytänäytön `.NavList > .NavLink.BtnP`-linkit ja mobiilinavigaation sivulaatikon `.NavDrawer > .NavLink`-linkit jakavat saman tilan.
- Työpöytänäytön linkkityyli perustuu kokonaan `.BtnP`-tyyliin, eikä linkkeihin lisätä erillistä kehystä. Niiden vasen reuna on samalla linjalla sivuston sisällön `.PageW` kanssa, joten negatiivista marginaalia ei tarvita kompensointiin.
- Tukee SSG:n esirenderöityä suoraa lähtöä ja web-asiakaspään renderöintiä
