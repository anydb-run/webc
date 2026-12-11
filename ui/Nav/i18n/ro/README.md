# Bară de navigație transparentă, suspendată, de tip sticky

Bară de navigare transparentă, fără chenar, cu sloturi pe ambele părți, care partajează token-urile de layout `Lg` `--w-max` și `--pad-x` pentru alinierea stânga-dreapta cu conținutul de dedesubt; suportă ascunderea automată la derularea în jos a containerului de scroll și afișarea la derularea în sus, și exportă `[onNav, navEmit]` bazate pe `rx.hook(true)` pentru a sincroniza stări externe precum `--nav-top` la nivelul întregii pagini.

## Exemplu de utilizare

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametri și exporturi

- Export implicit `Nav(dom, scroll_view, onState)`: montează sloturile stânga-dreapta și ascultă evenimentele de afișare/ascundere la derulare, returnând `[left, right, unmount]`
- Exporturi numite `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: leagă noduri de navigare existente și partajează notificările privind starea de afișare/ascundere
