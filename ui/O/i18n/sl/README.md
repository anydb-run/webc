# Podnaslov območja modrega obroča

Lahek naslov poglavija, označen z modrim praznim krogom `#0071e3`, ki podpira pritrditev dodatne reše za nadzorne elemente na desni strani.

## Primer uporabe

```js
const [setTitle, unmount] = O(section_el, 'Dokumentacija komponente')
```

## Parametri in vračane vrednosti

- `dom`: gostiteljsko vozlišče za pritrditev
- `title`: besedilo naslova
- `rightRender(extra)`: neobvezna funkcija za izris reše na desni strani, ki lahko vrne funkcijo za čiščenje
- Vrne `[setTitle, unmount]`: funkcija za posodobitev naslova in funkcija za razpovezovanje ter čiščenje
