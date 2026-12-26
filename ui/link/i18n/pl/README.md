# Blokowanie przeładowania strony w serwisie i otwieranie linków zewnętrznych w nowym oknie

Narzędzie w czystym JS dla strony przeglądarki, służące do klasyfikacji linków i przechwytywania kliknięć. Linki HTML z tego samego źródła są przekazywane do routera, a linki zewnętrzne automatycznie otwierają się w nowym oknie (tylko dla wersji webowej).

## Kluczowe punkty integracji

Gdy w kontenerze znajduje się wiele dynamicznych linków, `linkBind(root, onNav)` należy powiązać tylko raz. `onNav` przyjmuje docelowy adres, informację, czy jest to ta sama strona, kotwicę oraz oryginalny link. Strony już obsługiwane przez [router](https://webc.site/zh/ui/router) nie wymagają ponownego powiązania. Po odinstalowaniu kontenera należy wywołać zwróconą funkcję odłączającą.

## Przykłady użycia

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksportowane interfejsy

- `selfLink(a, e, skip_li?, local?)`: dla linków HTML z tego samego źródła blokuje domyślne przekierowanie i zwraca `[url, same_doc, hash]` (dla linków zewnętrznych automatycznie uzupełnia `target="_blank"` oraz `rel="noopener noreferrer"` i zwraca `null`)
- `linkBind(root, onNav, skip_li?, local?)`: pośredniczy w zdarzeniu `click` w kontenerze, sygnatura wywołania zwrotnego to `(url, same_doc, hash, link)`, zwraca funkcję odinstalowującą
- `DEFAULT_SKIP_LI`: domyślna lista prefiksów statycznych zasobów, które są pomijane (`/static/`, `/ls/`, `/font/` itp.)
- `local` domyślnie ma wartość `false`. Podczas podglądu plików lokalnych przekazanie `true` pozwala przechwytywać linki do ścieżki głównej oraz kotwice w tym samym protokole.
