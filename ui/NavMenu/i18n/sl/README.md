# NavMenu Odzivni zgornji navigacijski meni

Na namizju se vodoravno prikazujejo steklaste kapsulaste navigacijske povezave (trenutno aktivni element ima poudarek z dvojnima obroboma `.A`); ko širina pogleda pade na `<= 700px`, se meni samodejno zloži v okrogli gumb s tremi črtami, ob kliku pa se odpre stranska predalna navigacija `ui/Side`. Podpira tudi postopno hidriranje statično izbranih HTML povezav `<a>`.

## Uporaba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Izris na odjemalcu
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Domov', '/zh/', true],
    ['Dokumentacija', '/zh/doc/dev', false],
    ['Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG statični HTML s postopnim hidriranjem (obdržane neposredno izpisane oznake <a> za SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Značilnosti

- Namizni `.NavList > .NavLink` in mobilni predalni `.NavDrawer > .NavLink` delita isto stanje
- Aktivirano stanje `.A` uporablja steklasti videz in videz dvojne meje `3px double`
- Podpira neposredni izpis SSG predizrisa in spletni izris na odjemalcu
