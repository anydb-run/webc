# Rianú agus soilsiú ancaire scrollaithe

Gléas éisteachta scrollaithe éadrom, glan-JS, a ríomhann i bhfíor-am innéacs an teidil atá á léamh faoi láthair laistigh den fhuinneog radhairc nó den choimeádán scrollaithe, rud a spreagann soilsiú uathoibríoch an chatalóige taobh; soláthraíonn sé freisin an uirlis scanaála uathoibríoch teidil `spyScan`.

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

- Aschur réamhshocraithe `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: éist le himeachtaí scrollaithe `scroll_view`; nuair a athraíonn innéacs an eilimint sháraithe, glaoich ar `onActive(idx, el)`; tugtar an fheidhm glantacháin `unmount()` ar ais
- Aschur ainmnithe `spyScan(container, sel = 'h2[id], h3[id]')`: scannaigh eilimintí teidil le `id` laistigh den choimeádán; tugtar `[[id, text, level, el], ...]` ar ais
