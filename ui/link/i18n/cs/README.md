# Záchyt bezobnovovacího přechodu uvnitř webu a otevírání externích odkazů v novém okně

Nástroj pro klasifikaci odkazů a zachycení kliknutí čistě v JS, určený pro prohlížeče. Odkazy HTML ze stejného zdroje přebírá směrovač, externí odkazy se automaticky otevírají v novém okně (funguje pouze na webu).

## Klíčové body integrace

Pokud se v kontejneru nachází více dynamických odkazů, vazba `linkBind(root, onNav)` se naváže pouze jednou. `onNav` přijímá cílovou adresu, informaci, zda jde o stejnou stránku, kotvu a původní odkaz. Na stránkách, které již převzal [směrovač](https://webc.site/zh/ui/router), není nutné vazbu opakovat. Při odinstalaci kontejneru spusťte vrácenou odvolávací funkci.

## Příklady použití

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exportované rozhraní

- `selfLink(a, e, skip_li?, local?)`: U odkazů HTML ze stejného zdroje zabrání výchozímu přesměrování a vrátí `[url, same_doc, hash]` (u externích odkazů automaticky doplní `target="_blank"` a `rel="noopener noreferrer"` a vrátí `null`)
- `linkBind(root, onNav, skip_li?, local?)`: V kontejneru převzímá událost `click`, signatura zpětného volání je `(url, same_doc, hash, link)`, vrací odinstalovací funkci
- `DEFAULT_SKIP_LI`: Výchozí seznam předpon statických zdrojů, které se přeskočí (`/static/`, `/ls/`, `/font/` atd.)
- `local` má výchozí hodnotu `false`. Při náhledu místních souborů lze předat `true`, aby se zachytily odkazy na kořenovou cestu a kotvy se stejným protokolem.
