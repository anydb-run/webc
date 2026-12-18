# NavMenu Meni navigacioni i sipërm i përgjigjshëm

Në desktop, shfaqen horizontalisht lidhje navigimi në formë kapsulash xhami, të pavarura nga njëra-tjetra (ripërdorin `.BtnP` të `Btn`, me të njëjtën lartësi dhe pamje si `.BtnC` në të djathtë; elementi aktual `.A` dallon me hije të futur). Kur gjerësia e dritares `<= 700px`, kthehen automatikisht në një buton hamburgeri të rrumbullakët; me klikim hapet paneli anësor i navigimit `ui/Side`, duke përfshirë gjithashtu një listë lidhjesh HTML `<a>` me renderim statik të hidratimit gradual.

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

- Në desktop, `.NavList > .NavLink.BtnP` dhe në panelin anësor të celularit `.NavDrawer > .NavLink` përdorin të njëjtën gjendje
- Stili i lidhjeve në desktop vjen plotësisht nga `.BtnP`, pa kornizë shtesë; skaji i majtë përputhet me përmbajtjen e faqes `.PageW`, pa nevojë për kompensim me margjinë negative
- Mbështet nxjerrjen e pararenditur drejtpërdrejt me SSG dhe renderimin në klient me Web
