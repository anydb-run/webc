# Záchyt bezobnovovacího přechodu uvnitř webu a otevírání externích odkazů v novém okně

Nástroj pro klasifikaci odkazů a zachycení kliknutí čistě v JS na straně prohlížeče. Odkazy v HTML ze stejného původu předává routeru nebo PJAX pro bezobnovovací přechod, externí odkazy automaticky nastaví otevření v novém okně (pouze pro webovou stránku).

## Příklady použití

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exportované rozhraní

- `selfLink(a, e, skip_li)`: U HTML odkazů ze stejného původu zabrání výchozímu přesměrování a vrátí `[url, same_doc, hash]` (u externích odkazů automaticky doplní `target="_blank"` a `rel="noopener noreferrer"` a vrátí `null`)
- `linkBind(root, onNav, skip_li)`: Převzme událost `click` v zadaném kontejneru, podpis zpětného volání je `(url, same_doc, hash, link)`, vrací funkci pro odinstalování
- `DEFAULT_SKIP_LI`: Výchozí seznam předpon statických zdrojů, které se přeskočí (`/static/`, `/ls/`, `/font/` atd.)
