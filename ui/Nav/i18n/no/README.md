# Gjennomsiktig, flytende taknavigasjonslinje

Et gjennomsiktig, rammeløst navigasjonsfelt med spor på begge sider, som deler `Lg`-layouttokenene `--w-max` og `--pad-x` for å bli venstre- og høyrejustert til innholdet under. Støtter automatisk inntrekking ved nedrulling i rullebeholderen og visning ved opprulling, og eksporterer `[onNav, navEmit]` basert på `rx.hook(true)` for å knytte eksterne tilstander som `--nav-top` på tvers av hele siden.

## Viktige punkter ved tilkobling

`dom` brukes til å plassere navigeringen, mens `scroll_view` er beholderen der rulling faktisk skjer. Innholdet på venstre og høyre side knyttes til de to returnerte nodene. Den valgfrie `onState(hidden, floated)` mottar skjule-/visnings- og svevestatuser. Når siden avlastes, ryddes underkomponenter, eksterne abonnementer og navigering hver for seg.

## Brukseksempel

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametere og eksport

- Standard-eksport `Nav(dom, scroll_view, onState)`: Monterer venstre og høyre spor samt rulling-basert vis/skjul-lytter, returnerer `[left, right, unmount]`
- Namngitte eksporter `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: Binder eksisterende navigasjonsnoder og deler vis/skjul-tilstandsvarsler
