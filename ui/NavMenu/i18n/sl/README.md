# NavMenu Odzivni zgornji navigacijski meni

Namizna različica vodoravno prikazuje medsebojno neodvisne navigacijske povezave v obliki steklenih kapsul (ponovno uporablja `.BtnP` komponente `Btn`, ki je enako visoka in ima enak videz kot desna `.BtnC`; trenutno izbrani element `.A` je označen z vdolbeno senco). Pri širini zaslona `<= 700px` se samodejno zloži v okroglo gumbno ikono. Ob prvem kliku se po potrebi naloži stranska predala navigacije `ui/Side`, podprti pa so tudi seznama povezav HTML `<a>` s postopnim hidriranjem in statičnim izrisom.

## Ključne točke integracije

Za priklop pokličite `NavMenu(dom, pop_dom?, onPick?)`, ki vrne `[init, setActive, unmount]`. Z `init(items, active?)` hkrati nastavite seznam povezav in trenutno stran; vsak element potrebuje le `[label, href]`. Kot trenutno stran lahko prenesete naslov povezave ali indeks, začet s 0; če ga izpustite, se uporabi prejšnja izbira. Za samostojno preklop trenutne strani uporabite `setActive(key)`.

Namizna navigacija in mobilni predal skupaj uporabljata neobvezni `onPick(href, index, label)`, ki ne zahteva vračane vrednosti. Če je prenesen povratni klic, aplikacija sama obdela preusmeritev. Za statično navigacijo pokličite `navMenuHydrate` za povezavo že obstoječih povezav, ob odstranitvi pa pokličite vrnjeno funkcijo za čiščenje.

## Uporaba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Izris na odjemalcu
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Domov', '/zh/'],
  ['Dokumentacija', '/zh/doc/dev'],
  ['Komponente', '/zh/ui/']
], '/zh/')

// SSG statični HTML s postopnim hidriranjem (obdržane neposredno izpisane oznake <a> za SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Značilnosti

- Namizni `.NavList > .NavLink.BtnP` in mobilna predalna `.NavDrawer > .NavLink` skupaj uporabljata enako stanje.
- Slog namiznih povezav izhaja izključno iz `.BtnP`, brez dodatnega zunanja okvirja; levi rob je poravnan s vsebino strani `.PageW`, zato ni potrebna odškodnja z negativnim robnim poljem.
- Podpira neposredni izpis SSG predizrisa in spletni izris na odjemalcu

## Parametri in izvozi

- Privzeto se izvaža `NavMenu(dom, pop_dom = null, onPick = null)`, ki vrne `[init, setActive, unmount]`. `pop_dom` je element, v katerega se priklopi mobilni predal; če ga izpustite, se uporabi korenski element menija.
- `init(items, active = prejšnja izbira)` nastavi seznam povezav in trenutni element. Vsak element je `[label, href]`, za `active` pa lahko prenesete naslov povezave ali indeks, začet s 0.
- `setActive(indexOrHref)` posodobi trenutni element in skriva mobilni predal. `onPick(href, index, label)` se sproži ob kliku na namizni različici ali v predalu; pred sprožitvijo je trenutni element že posodobljen, izvorno preusmeritev pa je preprečena.
- Imenovano izvožena funkcija `navMenuHydrate(root, pop_dom = $root(), onPick = null)` prevzame vnaprej izrisano `.NavMenu`; `pop_dom` privzeto uporablja korenski element strani in vrne funkcijo za odstranitev. Če manjkajo gumbi ali seznam, vrne prazno funkcijo.
