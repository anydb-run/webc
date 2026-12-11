# Transparante, zwevende navigatiebalk die bovenaan blijft plakken

Transparante, randloze navigatiebalk met slots aan beide zijden, die de `Lg`-layouttokens `--w-max` en `--pad-x` deelt om links en rechts uit te lijnen met de inhoud eronder, automatisch inklapt bij naar beneden scrollen in de scrollcontainer en tevoorschijn komt bij naar boven scrollen, en op basis van `rx.hook(true)` `[onNav, navEmit]` exporteert om paginabreed externe status zoals `--nav-top` te synchroniseren.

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
