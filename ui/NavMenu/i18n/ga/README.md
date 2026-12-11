# NavMenu Menú navigála uachtair freagrach

Ar an ríomhaire deisce, taispeántar naisc navigála i gcruth capsla gloine i gcomhad cothrománach (tá an mír ghníomhach faoi láthair le solas líne dhúbailte `.A`); nuair a bhíonn leithead an fhuinneoige `<= 700px`, filltear é go huathoibríoch ina chnaipe burger cruinn, agus nuair a chliceáiltear air, nochtar drathar taobh navigála `ui/Side`. Tacaíonn sé freisin le liostaí naisc HTML `<a>` a dhéantar uisciú céimnitheach orthu agus a thaispeántar go statach.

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

- Cuidíonn `.NavList > .NavLink` ar an ríomhaire deisce agus `.NavDrawer > .NavLink` sa drathar glúine leis an staid chéanna.
- Úsáideann an staid ghníomhach `.A` cuma ghloine agus teicstúr dhá thimpeallán `3px double`.
- Tacaíonn sé le réamhthaispeántas SSG agus le taispeántas ar an gcliant gréasáin.
