# NavMenu Menú navigála uachtair freagrach

Ar an deasc, taispeántar naisc naiscniúcháin chriostail ghloine neamhspleácha trasnán (ag athúsáid `.BtnP` ó `Btn`, ar aon airde agus aon chaighdeán le `.BtnC` ar dheis; comharthaítear an mhír reatha `.A` le scátháil infhillte). Nuair a bhíonn leithead an fhuinneoige `<= 700px`, filltear iad go huathoibríoch ina gcnaipe hamburger ciorclach; ar an gcéad chliceáil, luchtófar an t-oirbeart taobh `ui/Side` de réir mar is gá. Tacaítear freisin le liostaí naisc HTML `<a>` a úsáideann uisciú céimnitheach agus renderáil statach.

## Príomhphointí nascúcháin

Glaoigh ar `NavMenu(dom, pop_dom?, onPick?)` chun é a nascadh; aisghabhann sé `[init, setActive, unmount]`. Úsáid `init(items, active?)` chun na naisc agus an leathanach reatha a shocrú ag an am céanna; ní mór ó gach mír ach `[label, href]`. Is féidir seoladh naisc nó innéacs ó 0 a thabhairt don leathanach reatha; má fhágtar ar lár é, coinneofar an rogha roimhe seo. Chun an leathanach reatha a athrú ar leithligh, úsáid `setActive(key)`.

Comhroinneann an naiscniú deisce agus an t-oirbeart soghluaiste an `onPick(href, index, label)` roghnach; ní gá luach a thabhairt ar ais. Má chuirtear cúldearnadh isteach, láimhseálfaidh an feidhmchlár an t-ardú. Chun naiscniú statach, glaoigh ar `navMenuHydrate` chun na naisc atá ann cheana a nascadh; agus é á dhí-nascadh, glaoigh ar an bhfeidhm ghlanaithe a aisghabhann sé.

## Úsáid

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Taispeántas ar an gcliant
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Baile', '/zh/'],
  ['Docháin', '/zh/doc/dev'],
  ['Comhpháirteanna', '/zh/ui/']
], '/zh/')

// Uisciú céimnitheach HTML statach SSG (coinnítear na clibeanna `<a>` a thaispeántar go díreach chun SEO a chaomhnú)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Gnéithe

- Tá an t-istáit chéanna ag `.NavList > .NavLink.BtnP` ar an bhfeidhmchlár agus ag `.NavDrawer > .NavLink` sa sleamhnán ghluaise
- Tagann stíl na naisc ar an bhfeidhmchlár go hiomlán ó `.BtnP`, gan aon fhráma seachtrach breise, an oireadh clé comhlinne le `.PageW` ábhar an scáileáin, ní gá aon chompordán frithchuimhíoch diúltach
- Tacaíonn sé le réamhthaispeántas SSG agus le taispeántas ar an gcliant gréasáin.

## Paraiméadair agus aschuir

- Aschuir réamhshocraithe `NavMenu(dom, pop_dom = null, onPick = null)`, a aisghabhann `[init, setActive, unmount]`. Is é `pop_dom` an coimeádán ina nascfar an t-oirbeart soghluaiste; má fhágtar ar lár é, úsáidtear bunphointe an roghchlair.
- `init(items, active = an rogha roimhe seo)` socraíonn liosta na nasc agus an mhír reatha. Is é `[label, href]` gach mír; is féidir seoladh naisc nó innéacs ón mbearr a thabhairt do `active`.
- `setActive(indexOrHref)` nuashonraíonn an mhír reatha agus dúnann an t-oirbeart soghluaiste. Spreagtar `onPick(href, index, label)` nuair a chliceáiltear ar an deisce nó san oirbeart; roimh an bhfreagairt, tá an mhír reatha nuashonraithe cheana agus cuireadh bac ar an ardú nathúrtha.
- Aschuir ainmnithe `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: glacadh le `.NavMenu` a renderáladh roimh ré; is é `pop_dom` bunphointe an leathanaigh mar réamhshocraithe. Aisghabhann sé feidhm dhí-nascadh. Mura bhfuil cnaipe ná liosta ann, aisghabhann sé feidhm neamhghníomhach.
