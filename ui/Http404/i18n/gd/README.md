# Earrann duilleag-mhearachd 404

Earrann eadar-ghnìomhach meadhanach airson teachdaireachd 404 is sìthiche bheag de ghlainne leaghte, a’ toirt a-steach sùilean a’ leantainn, losgadh leusair feargach, is easter egg far a sèidh e is a re-bhreith nuair a bhriogas tu air; a’ toirt taic do ghluasad an t-seòlaidh-tarsnach is a’ chànan aig an aon àite tro `setHref` is `$i18n`.

## Prìomh phuingean ceangail

Airson làrach stèidhichte, cuir seachad seòladh an duilleig-dhachaigh a-mhàin. Ma dh'fheumas aplacaid aon-dhuilleig an siubhal air ais a ghabhail os làimh, solàthraich `onHome(href, event)`. Às dèidh cànan atharrachadh, gairm `setHref(next)`; gheibh an call-back an seòladh ùr. Nuair a dh'fhalas tu an duilleig mhearachd, gairm `unmount()`.

## Eisimpleir cleachdaidh

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Paramadairean is luachan tilleadh

- `dom`: an eileamaid-ùghdarrais far a n-aonaichear an earrann
- `home_href`: seòladh-cheangail an duilleig-dhachaigh, gu h-àbhaisteach `'/'`
- `onHome(href, event)`: gairm-fhillte roghnach airson briogadh a’ phutain tilleadh a ghlacadh (cleachdte gu tric airson iasad PJAX)
- Luach tilleadh `[setHref, unmount]`: `setHref(next_href)` ùraicheas ceangal a’ phutain tilleadh, `unmount()` glanaidh cuairt-beò an ghleusaidh, na sreathan leusair/canbhas, is sgriosaidh e an earrann
