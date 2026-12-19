# Transparante, zwevende navigatiebalk die bovenaan blijft plakken

Transparante, randloze navigatiebalk met slots aan beide zijden, die de `Lg`-layouttokens `--w-max` en `--pad-x` deelt om links en rechts uit te lijnen met de inhoud eronder, automatisch inklapt bij naar beneden scrollen in de scrollcontainer en tevoorschijn komt bij naar boven scrollen, en op basis van `rx.hook(true)` `[onNav, navEmit]` exporteert om paginabreed externe status zoals `--nav-top` te synchroniseren.

## Belangrijkste integratiepunten

`dom` is bestemd voor de navigatie; `scroll_view` is de container waarin de scrolling daadwerkelijk plaatsvindt. Koppel de linker- en rechterinhoud respectievelijk aan de twee teruggegeven nodes. De optionele `onState(hidden, floated)` ontvangt de status van zichtbaarheid en zweven. Ruis bij ontkoppeling van de pagina de subcomponenten, externe abonnementen en de navigatie op.

## Gebruiksvoorbeeld

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameters en exports

- Standaardexport `Nav(dom, scroll_view, onState)`: koppelt de linker- en rechterslots en luistert naar zichtbaarheid bij scrollen, retourneert `[left, right, unmount]`
- Genaamde exports `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: koppelt bestaande navigatieknooppunten en deelt statusmeldingen voor zichtbaarheid
