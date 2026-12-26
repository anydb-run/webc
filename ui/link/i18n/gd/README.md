# Stadadh gun ùrachadh taobh a-staigh làrach agus fosgladh ceanglaichean taobh a-muigh ann an uinneag ùr

Inneal glan JS airson taobh a' bhrobhsair a' rangachadh ceanglaichean agus a' bacadh briogaidhean; ghabhaidh an t-siostam-rathaid smachd air ceanglaichean HTML den aon thùs, agus fosglaidh ceanglaichean taobh a-muigh ann an uinneag ùr gu fèin-obrachail (airson an taobh Web a-mhàin).

## Prìomh phuingean an ceangail

Nuair a tha iomadh ceangal dinimigeach taobh a-staigh a' chonnair, ceangail `linkBind(root, onNav)` aon turas a-mhàin. Gabhaidh `onNav` seòladh an t-ìre-targaid, an e an aon dhuilleag a th' ann, an t-anchair agus an ceangal tùsail. Chan eil feum air a cheangal a-rithist air duilleagan a tha air am gabhail thairis mar-thà leis [rathaid](https://webc.site/zh/ui/router). Nuair a thèid a' chonnair a thoirt air falbh, ruith an gnìomh dì-cheangail a thilleas e.

## Eisimpleir cleachdaidh

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eadar-aghaidhean air an cur a-mach

- `selfLink(a, e, skip_li?, local?)`: Airson ceanglaichean HTML den aon thùs, bacadh e an gluasad àbhaisteach agus tilleas `[url, same_doc, hash]` (air ceanglaichean taobh a-muigh, cuiridh e `target="_blank"` is `rel="noopener noreferrer"` ris gu fèin-obrachail agus tilleas `null`).
- `linkBind(root, onNav, skip_li?, local?)`: Mar fhàsmhor air tachartasan `click` air a' chonnair; is e `(url, same_doc, hash, link)` comharra an ghluaisidh, agus thilleas e gnìomh dì-cheangail
- `DEFAULT_SKIP_LI`：Liosta ro-làimh de roghainnean-rois goireasan stèidhichte ri leum thairidh (`/static/`, `/ls/`, `/font/`, msaa)
- Tha `local` gu h-àbhaisteach air `false`. Nuair a thathar a' ro-shealladh faidhlichean ionadail, cuir `true` a-steach gus ceanglaichean don phrìomh shlighe is an t-anchair aig an aon phròtacal a bhacadh.
