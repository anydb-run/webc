# Gennemsigtig flydende loftnavigation

Gennemsigtig kantløs navigationsbjælke med slots på begge sider, som deler `Lg`-layouttokens `--w-max` og `--pad-x` og er venstre- og højrestillet med indholdet nedenunder, understøtter automatisk sammenklapning ved scroll nedad og fremtoning ved scroll opad samt eksporterer `[onNav, navEmit]` baseret på `rx.hook(true)` til samkøring på hele siden af ekstern tilstand som `--nav-top`.

## Vigtige integrationspunkter

`dom` bruges til at rumme navigationen, `scroll_view` er den container, hvor selve rullningen finder sted. Indhold på venstre og højre side knyttes hver især til de to returnerede noder. Den valgfrie `onState(hidden, floated)` modtager status for synlighed og svævning. Ved afinstallation af siden ryddes underkomponenter, eksterne abonnementer og navigation hver især.

## Brugseksempel

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametre og eksport

- Standardeкспорт `Nav(dom, scroll_view, onState)`: monterer venstre og højre slots samt lytter på rulle-synlighed, returnerer `[left, right, unmount]`
- Navngivne eksporter `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: binder eksisterende navigationsnoder og deler notifikationer om synlighedsstatus
