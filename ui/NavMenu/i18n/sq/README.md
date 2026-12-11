# NavMenu Meni navigacioni i sipërm i përgjigjshëm

Në desktop shfaqet horizontalisht si një varg lidhjesh navigacioni në formë kapsulash prej xhami (elementi aktualisht aktivizuar ka një theksim me kornizë të dyfishtë `.A`); kur gjerësia e dritares `<= 700px`, kthehet automatikisht në një buton hamburgeri rrumbullak; me klikim hapet paneli anësor `ui/Side` për navigim, duke mbështetur njëkohësisht edhe listat HTML `<a>` me renderim statik dhe hidratim progresiv.

## Përdorimi

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderimi në klient
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Faqja kryesore', '/zh/', true],
    ['Dokumentacioni', '/zh/doc/dev', false],
    ['Komponentët', '/zh/ui/', false]
  ],
  document.body
)

// SSG: HTML statik me hidratim progresiv (ruhen etiketat <a> të nxjerra drejtpërdrejt për SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Karakteristikat

- `.NavList > .NavLink` në desktop dhe `.NavDrawer > .NavLink` në panelin anësor të celularit ndajnë të njëjtën gjendje
- Gjendja aktive `.A` përdor efektin e xhamit dhe një kornizë me dy vija `3px double`
- Mbështet nxjerrjen e pararenditur drejtpërdrejt me SSG dhe renderimin në klient me Web
