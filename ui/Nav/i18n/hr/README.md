# Prozirna lebdeća navigacijska traka pričvršćena na vrh

Prozirna navigacijska traka bez okvira, s utorima s obje strane, dijeli tokene rasporeda `Lg` `--w-max` i `--pad-x` te je po lijevom i desnom rubu poravnata sa sadržajem ispod. Podržava automatsko skrivanje pri pomicanju prema dolje u kontejneru za pomicanje i pojavljivanje pri pomicanju prema gore, a izvozi i `[onNav, navEmit]` temeljen na `rx.hook(true)` za povezivanje vanjskih stanja poput `--nav-top` na razini cijele stranice.

## Ključne točke integracije

`dom` služi za pohranu navigacije, dok je `scroll_view` kontejner u kojem se zapravo događa pomicanje. Sadržaj s lijeve i desne strane dodijelite dvama vraćenim čvorovima. Opcioni `onState(hidden, floated)` prima informacije o stanjima skrivanja i lebdenja. Pri uklanjanju stranice redom očistite podkomponente, vanjske pretplate i navigaciju.

## Primjer upotrebe

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametri i izvozi

- Zadani izvoz `Nav(dom, scroll_view, onState)`: postavlja lijevi i desni utor te nadzire prikazivanje i skrivanje pri pomicanju, a vraća `[left, right, unmount]`
- Imenovani izvozi `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: vežu postojeći navigacijski čvor i dijele obavijesti o stanju prikazivanja i skrivanja
