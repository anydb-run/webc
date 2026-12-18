# Oldalon belüli frissítésmentes átirányítás és külső linkek új ablakban megnyitása

Böngészőoldali, tisztán JS-alapú linkosztályozó és kattintás-figyelő eszköz. Az azonos forrásból származó HTML-linkek kezelését a router vagy a PJAX veszi át frissítés nélkül, a külső linkeknél pedig automatikusan új ablakban történő megnyitás van beállítva (kizárólag webes környezetben alkalmazható).

## Használati példa

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exportált interfészek

- `selfLink(a, e, skip_li)`: az azonos forrásból származó HTML-linkek esetén megakadályozza az alapértelmezett átirányítást, és `[url, same_doc, hash]` értéket ad vissza (a külső linkeknél automatikusan kiegészíti a `target="_blank"` és a `rel="noopener noreferrer"` attribútumokat, majd `null` értéket ad vissza).
- `linkBind(root, onNav, skip_li)`: a megadott tartályon átveszi a `click` eseményeket; a visszahívás szignatúrája `(url, same_doc, hash, link)`, egy eltávolító függvényt ad vissza.
- `DEFAULT_SKIP_LI`: az alapértelmezés szerint átugrott statikus erőforrások elérésiútvonal-előtagjainak listája (`/static/`, `/ls/`, `/font/` stb.).
