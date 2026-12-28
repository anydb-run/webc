# Rianú agus soilsiú ancaire scrollaithe

Gléas éisteachta scrollaithe éadrom, glan-JS, a ríomhann i bhfíor-am innéacs an teidil atá á léamh faoi láthair laistigh den fhuinneog radhairc nó den choimeádán scrollaithe, rud a spreagann soilsiú uathoibríoch an chatalóige taobh; soláthraíonn sé freisin an uirlis scanaála uathoibríoch teidil `spyScan`.

## Príomhphointí nascáilte

Cuir isteach na nóid teidil atá ordaithe de réir ord léitheoireachta agus `onActive(index, el)`. Nuair a nascáiltear, comhthreoraítear an mhír reatha láithreach; ina dhiaidh sin, ní thugtar an glaoch ar ais ach nuair a athraíonn an mhír a bhfuil bualadh léi. Tar éis an chorp a athdhéanamh, díghabháiltear an t-úsáideochán sean ar dtús, agus ansin nascáiltear arís é leis an liosta nua teidil.

## Sampla úsáide

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paraiméadair agus aschur

- As default, export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` is fixed as an array of elements, listens to the `scroll_view` scroll event, and calls `onActive(idx, el)` when the index of the matching element changes; returns the cleanup function `unmount()`.
- Aschur ainmnithe `spyScan(container, sel = 'h2[id], h3[id]')`: scannaigh eilimintí teidil le `id` laistigh den choimeádán; tugtar `[[id, text, level, el], ...]` ar ais
