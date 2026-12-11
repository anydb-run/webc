# Blokowanie przeładowania strony w serwisie i otwieranie linków zewnętrznych w nowym oknie

Narzędzie w czystym JS, działające po stronie przeglądarki, do klasyfikacji linków i blokowania kliknięć. Linki HTML z tego samego domeny są bezprzeładowaniowo obsłużane przez routing lub PJAX, a linki zewnętrzne automatycznie otwierane w nowym oknie (dotyczy tylko strony Web).

## Przykłady użycia

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksportowane interfejsy

- `selfLink(a, e, skip_li)`: dla linków HTML z tego samego domeny blokuje domyślne przekierowanie i zwraca `[url, same_doc, hash]` (dla linków zewnętrznych automatycznie dodaje `target="_blank"` oraz `rel="noopener noreferrer"` i zwraca `null`)
- `linkBind(root, onNav, skip_li)`: przekazuje zdarzenia `click` w kontenerze; sygnatura funkcji zwrotnej to `(url, same_doc, hash, link)`, zwraca funkcję odinstalowującą
- `DEFAULT_SKIP_LI`: domyślna lista prefiksów statycznych zasobów, które są pomijane (`/static/`, `/ls/`, `/font/` itp.)
