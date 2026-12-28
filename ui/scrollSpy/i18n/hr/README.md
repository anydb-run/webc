# Praćenje isticanja sidrišta pri pomicanju

Lahek čisti JS osluškivač pomicanja koji u stvarnom vremenu izračunava indeks trenutno pročitane naslovne stavke unutar preglednog područja ili kontejnera za pomicanje te upravlja automatskim isticanjem sadržaja u bočnoj traci; ujedno nudi i alat za automatsko skeniranje naslova `spyScan`.

## Ključne točke povezivanja

Proslijedite čvorove naslova poredane redoslijedom čitanja i `onActive(index, el)`. Pri povezivanju odmah sinkronizirajte trenutni stavak, a povratnu funkciju pozovite tek kad se aktivni stavak promijeni. Nakon ponovnog sastavljanja glavnog teksta najprije odjavite starog poslušatelja, a zatim ponovno povežite koristeći novu listu naslova.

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

- Zadan izvoz `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` je fiksni niz elemenata, prati događaj pomicanja `scroll_view` i pri promjeni indeksa pogođenog elementa poziva `onActive(idx, el)`, vraćajući funkciju za čišćenje `unmount()`
- Imenovani izvoz `spyScan(container, sel = 'h2[id], h3[id]')`: skenira elemente naslova s atributom `id` unutar kontejnera i vraća `[[id, text, level, el], ...]`
