# Comhpháirt leathanach earráide 404

Comhpháirt idirghníomhach lárnaithe le spioradín gloine leachtach a thaispeánann 404, lena n-áirítear súile a leanann an t-úsáideoir, léasair feargach a scaoileadh, agus clúishín pléascadh-athbheoú nuair a chliceáiltear air; is féidir an seoladh sprioc agus an teanga a athrú in áit trí `setHref` agus `$i18n`.

## Sampla úsáide

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Paraiméadair agus luachanna ar ais

- `dom`: an t-eilimint chomhpháirt toilleora ina gcuirtear an comhpháirt i bhfeidhm
- `home_href`: seoladh na naisc ar an bpríomhpháirt, `'/'` mar réamhshocrú
- `onHome(href, event)`: callbhall roghnach chun cliceáil an chnaipe ar ais a ghabháil (úsáidtear go minic chun aistriú PJAX a dhéanamh)
- Luach ar ais `[setHref, unmount]`: nuashonraíonn `setHref(next_href)` nasc an chnaipe ar ais; glanann `unmount()` an timthriall beochana, na sraitheanna léasair/chanbháis, agus scriosann sé an comhpháirt
