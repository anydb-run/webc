# Praćenje isticanja sidrišta pri pomicanju

Lahek čisti JS osluškivač pomicanja koji u stvarnom vremenu izračunava indeks trenutno pročitane naslovne stavke unutar preglednog područja ili kontejnera za pomicanje te upravlja automatskim isticanjem sadržaja u bočnoj traci; ujedno nudi i alat za automatsko skeniranje naslova `spyScan`.

## Primjer upotrebe

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametri i izvozi

- Zadani izvoz `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: osluškuje događaje pomicanja u `scroll_view` i, kada se promijeni indeks pogođenog elementa, poziva `onActive(idx, el)`; vraća funkciju za čišćenje `unmount()`
- Imenovani izvoz `spyScan(container, sel = 'h2[id], h3[id]')`: skenira elemente naslova s atributom `id` unutar kontejnera i vraća `[[id, text, level, el], ...]`
