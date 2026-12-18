# NavMenu Menú navigála uachtair freagrach

Taispeáintear naisc chomhtháthaithe neamhspleácha i bhfoirm chápsúil ghloine go cothrománach ar an bhfeidhmchlár (úsáid á dhéanamh as `.BtnP` ó `Btn` arís, ar airde agus ar ghné chéanna le `.BtnC` ar an taobh deas, agus aithnítear an t-earra reatha `.A` le scáthán istigh); nuair a bhíonn leathanacht an tsubfhaimh `<= 700px`, faisktíonn sé go huathoibríoch go cnaipe hamburger cruinn, cliceáil chun sleamhnán taobh `ui/Side` a oscailt, agus tacaíonn sé le liosta naisc HTML `<a>` le hidrú céimneach léarscáil staticeach.

## Úsáid

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Taispeántas ar an gcliant
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Baile', '/zh/', true],
    ['Doiciméadú', '/zh/doc/dev', false],
    ['Comhpháirteanna', '/zh/ui/', false]
  ],
  document.body
)

// Uisciú céimnitheach HTML statach SSG (coinnítear na clibeanna `<a>` a thaispeántar go díreach chun SEO a chaomhnú)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Gnéithe

- Tá an t-istáit chéanna ag `.NavList > .NavLink.BtnP` ar an bhfeidhmchlár agus ag `.NavDrawer > .NavLink` sa sleamhnán ghluaise
- Tagann stíl na naisc ar an bhfeidhmchlár go hiomlán ó `.BtnP`, gan aon fhráma seachtrach breise, an oireadh clé comhlinne le `.PageW` ábhar an scáileáin, ní gá aon chompordán frithchuimhíoch diúltach
- Tacaíonn sé le réamhthaispeántas SSG agus le taispeántas ar an gcliant gréasáin.
