# Lahka virtualna prekrivna posoda za drsne vrstice

Skrij izvorne drsne vrstice in nariši plavajoče drsnike na obeh, vodoravni in navpični osi.

## Primer uporabe

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri in vračane vrednosti

- `dom`: zunanji gostiteljski vozel z določeno višino ali širino
- `axis`：smer pomika, `'v'` (navpično) ali `'h'` (vodoravno)
- cls: dodatno ime razreda sloga
- Vrne `[inner, sync, unmount]`: vsebnik vsebine, funkcija za preračun velikosti in funkcija za uničenje
