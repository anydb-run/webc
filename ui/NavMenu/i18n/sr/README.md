# NavMenu — responzivni gornji navigacioni meni

На десктопу се хоризонтално приказују међусобно независни навигациони линкови у облику стаклених капсула (поново се користи `.BtnP` из `Btn`, исте висине и изгледа као десни `.BtnC`, а тренутно активна ставка `.A` означава се урезеном сенком); када ширина приказа `<= 700px`, аутоматски се склапају у округли хамбургер-дугме, чијим кликом се отвара бочна извлачна навигација `ui/Side`, уз подршку за листу HTML `<a>` линкова са прогресивним хидратационим статичким рендеровањем.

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

- `.NavList > .NavLink.BtnP` на десктопу и `.NavDrawer > .NavLink` у мобилној извлачној навигацији деле исто стање
- Стил линкова на десктопу у потпуности потиче из `.BtnP`, без додатног оквира; лева ивица поравната је са садржајем странице `.PageW`, па није потребна компензација негативним маргином
- Podržava SSG prerenderovan izlaz i web klijentski render
