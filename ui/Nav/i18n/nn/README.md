# Gjennomsiktig, flytande taknavigeringslinje

Gjennomsiktig, rammelaus navigasjonslinje med spor på begge sider som deler `Lg`-layouttokena `--w-max` og `--pad-x` og er justert til venstre og høgre med innhaldet nedanfor. Ho kan faldast automatisk saman når rullebeholderen rullar ned og gli fram når ein rullar opp. Ho eksporterer òg `[onNav, navEmit]` basert på `rx.hook(true)` for samhandling med eksterne tilstandar som `--nav-top` på tvers av heile sida.

## Bruksempel

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrar og eksportar

- Standardeksport `Nav(dom, scroll_view, onState)`: Monterer venstre og høgre spor og lyttar til rulling for å vise og skjule, og returnerer `[left, right, unmount]`
- Namngjevne eksportar `navBind(root, scroll_view, onState)`, `onNav(fn)` og `navEmit(hide, floated)`: Bind eksisterande navigasjonsnodar og del notifikasjonar om synleg/uskjult-tilstand
