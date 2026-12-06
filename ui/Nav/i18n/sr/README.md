# Providna lebdeća navigaciona traka fiksirana na vrhu

Providna navigaciona traka bez okvira sa slotovima na obe strane; podržava automatsko saklanje pri skrolovanju nadole i ponovno pojavljivanje pri skrolovanju naviše.

## Primer korišćenja

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametri i povratne vrednosti

- `dom`: čvor domaćin na koji se montira
- `scroll_view`: opciona posuda za praćenje skrolovanja; nakon prosleđivanja omogućava saklanje pri kretanju nadole i prikaz pri kretanju naviše
- Vraća `[left, right, unmount]`: posude za levi i desni slot i funkcija za čišćenje pri demontiranju
