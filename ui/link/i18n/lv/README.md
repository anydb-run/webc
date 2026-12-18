# Iekšvietnes pārtveršana bez pārlādēšanas un ārējo saišu atvēršana jaunā logā

Tīri JS rīks pārlūka pusē saišu klasifikācijai un klikšķu pārtveršanai. Vienās domēna HTML saites nodod maršrutētājam vai PJAX, lai tās apstrādātu bez pārlādēšanas, savukārt ārējām saitēm automātiski iestatīts atvēršana jaunā logā (der tikai tīmekļa platformā).

## Lietošanas piemēri

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksportējamie saskarnes elementi

- `selfLink(a, e, skip_li)` — bloķē vienās domēna HTML saišu noklusējuma pāreju un atgriež `[url, same_doc, hash]` (ārējām saitēm automātiski pievieno `target="_blank"` un `rel="noopener noreferrer"` un atgriež `null`)
- `linkBind(root, onNav, skip_li)` — pārstāv `click` notikumu konteinerī; atkllides funkcijas paraksts ir `(url, same_doc, hash, link)`, un tā atgriež atinstalēšanas funkciju
- `DEFAULT_SKIP_LI` — noklusējuma saraksts ar statisko resursu prefiksiem, kurus izlaiž (piemēram, `/static/`, `/ls/`, `/font/`)
