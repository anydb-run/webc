# Iekšvietnes pārtveršana bez pārlādēšanas un ārējo saišu atvēršana jaunā logā

Tīmekļa pārlūkprogrammai paredzēts tīrs JS rīks saites klasificēšanai un klikšķu bloķēšanai, vienās izcelsmes HTML saites pārsūta maršrutētājam, ārējās saites automātiski iestata atvēršanu jaunā logā (darbojas tikai tīmekļa vidē).

## Pieslēgšanas pamatprincipi

Ja konteinerī ir vairākas dinamiskas saites, `linkBind(root, onNav)` piesaista tikai vienu reizi. `onNav` saņem mērķa adresi, informāciju, vai tā ir tajā pašā lapā, enkuru un sākotnējo saiti. Lapām, kuras jau pārņēmis [maršrutētājs](https://webc.site/zh/ui/router), atkārtota piesaiste nav nepieciešama. Atinstalējot konteineru, izpilda atgrieztā atsaistīšanas funkcija.

## Lietošanas piemēri

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksportējamie saskarnes elementi

- `selfLink(a, e, skip_li?, local?)`：vienās izcelsmes HTML saitēm bloķē noklusējuma pāreju un atgriež `[url, same_doc, hash]`（ārējām saitēm automātiski pievieno `target="_blank"` un `rel="noopener noreferrer"` un atgriež `null`）
- `linkBind(root, onNav, skip_li?, local?)`：konteinerā pārstāv `click` notikumu, atpakaizsauces paraksts ir `(url, same_doc, hash, link)`, atgriež atinstalēšanas funkciju
- `DEFAULT_SKIP_LI` — noklusējuma saraksts ar statisko resursu prefiksiem, kurus izlaiž (piemēram, `/static/`, `/ls/`, `/font/`)
- `local` noklusējuma vērtība ir `false`. Skatot lokālos failus, norādot `true`, var bloķēt tā paša protokola saknes ceļa un enkura saites.
