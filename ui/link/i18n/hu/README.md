# Oldalon belüli frissítésmentes átirányítás és külső linkek új ablakban megnyitása

Browszeroldali, tisztán JS-alapú linkcsoportosító és kattintásinterceptelő eszköz: az azonos forrású HTML-linkeket a router veszi át, a külső linkek pedig automatikusan új ablakban nyílnak meg (kizárólag webes környezethez).

## Integrációs tudnivalók

Ha a konténerben több dinamikus link is van, a `linkBind(root, onNav)`-t csak egyszer kössük meg. Az `onNav` a célcímet, az ugyanarra az oldalra való tartozást, a horgonyt és az eredeti linket fogadja. Azoknál az oldalakon, amelyeket már a [router](https://webc.site/zh/ui/router) átvett, nem szükséges újra megkötni. A konténer eltávolításakor hívjuk meg a visszatérített leválasztófüggvényt.

## Használati példa

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exportált interfészek

- `selfLink(a, e, skip_li?, local?)`: az azonos forrású HTML-linkek esetén megakadályozza az alapértelmezett átirányítást, és `[url, same_doc, hash]` értéket ad vissza (a külső linkekhez automatikusan hozzáadja a `target="_blank"` és a `rel="noopener noreferrer"` attribútumokat, és `null` értéket ad vissza)
- `linkBind(root, onNav, skip_li?, local?)`: a konténeren továbbítja a `click` eseményt; a visszahívás aláírása `(url, same_doc, hash, link)`, és egy leválasztófüggvényt ad vissza
- `DEFAULT_SKIP_LI`: az alapértelmezés szerint átugrott statikus erőforrások elérésiútvonal-előtagjainak listája (`/static/`, `/ls/`, `/font/` stb.).
- `local` alapértelmezése `false`. Helyi fájlok előnézetekor az `true` érték megadása révén az azonos protokollú gyökérútvonalak és horgonyhivatkozások is interceptálhatók.
