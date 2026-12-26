# Bară de navigație transparentă, suspendată, de tip sticky

Bară de navigare transparentă, fără chenar, cu sloturi pe ambele părți, care partajează token-urile de layout `Lg` `--w-max` și `--pad-x` pentru alinierea stânga-dreapta cu conținutul de dedesubt; suportă ascunderea automată la derularea în jos a containerului de scroll și afișarea la derularea în sus, și exportă `[onNav, navEmit]` bazate pe `rx.hook(true)` pentru a sincroniza stări externe precum `--nav-top` la nivelul întregii pagini.

## Puncte cheie de integrare

`dom` este folosit pentru a stoca navigarea, iar `scroll_view` este containerul în care are loc efectiv derularea. Conținutul din stânga și din dreapta este atașat celor două noduri returnate. Funcția opțională `onState(hidden, floated)` primește stările de vizibilitate și de plutire. La descărcarea paginii, se curăță componentele copil, abonamentele externe și navigarea.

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
