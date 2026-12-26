# Prozorna plavajoča stropna navigacijska vrstica

Prosojna navigacijska vrstica brez okvirja z režama na obeh straneh, ki uporablja skupna razporeditvena žetona `Lg` `--w-max` in `--pad-x`, da se na levi in desni poravna s spodnjo vsebino. Ob drsenju navzdol v drsnem vsebniku se samodejno skrije, ob drsenju navzgor pa se prikaže kot plavajoča vrstica. Izvaža tudi `[onNav, navEmit]` na osnovi `rx.hook(true)` za usklajevanje zunanjih stanj, kot je `--nav-top`, po celotni strani.

## Ključne točke povezave

`dom` se uporablja za navigacijo, `scroll_view` pa je vsebnik, v katerem dejansko poteka pomikanje. Vsebino na levi in desni strani priključite na oba vrnjena vozlišča. Izbirni `onState(hidden, floated)` sprejema stanja skritosti in lebdenja. Ob odstranitvi strani ločeno počistite podkomponente, zunanje naročnine in navigacijo.

## Primer uporabe

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametri in izvozi

- Privzeto izvaža `Nav(dom, scroll_view, onState)`: namesti levo in desno režo ter poslušalce za prikaz in skritje ob drsenju ter vrne `[left, right, unmount]`
- Imenovano izvaža `navBind(root, scroll_view, onState)`, `onNav(fn)` in `navEmit(hide, floated)`: poveže obstoječe navigacijsko vozlišče in omogoči skupno obveščanje o stanju prikaza in skritja
