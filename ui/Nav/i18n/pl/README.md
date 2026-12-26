# Przejrzysty, unoszący się przyklejony pasek nawigacyjny

Przezroczysty, bezramkowy pasek nawigacyjny z gniazdami po obu stronach, współdzielący tokeny układu `Lg` `--w-max` i `--pad-x` i wyrównany lewą i prawą krawędzią z treścią poniżej, obsługujący automatyczne zwijanie przy przewijaniu w dół i wysuwanie przy przewijaniu w górę kontenera przewijania oraz eksportujący oparte na `rx.hook(true)` `[onNav, navEmit]` do synchronizacji całej strony ze stanami zewnętrznymi, takimi jak `--nav-top`.

## Kluczowe punkty integracji

`dom` służy do umieszczenia nawigacji, a `scroll_view` to kontener, w którym faktycznie zachodzi przewijanie. Treść po lewej i prawej stronie przypisz odpowiednio do dwóch zwracanych węzłów. Opcjonalna funkcja `onState(hidden, floated)` odbiera stany ukrycia/widoczności i unoszenia. Podczas odładowywania strony należy kolejno zwolnić komponenty podrzędne, zewnętrzne subskrypcje oraz nawigację.

## Przykład użycia

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametry i eksporty

- Domyślny eksport `Nav(dom, scroll_view, onState)`: montuje lewe i prawe gniazda oraz nasłuchuje ukrywania i pokazywania przy przewijaniu, zwraca `[left, right, unmount]`
- Eksporty nazwane `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: wiążą istniejące węzły nawigacji i współdzielą powiadomienia o stanie ukrycia i pokazania
