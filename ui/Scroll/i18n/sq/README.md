# Kontejner i lehtë i shiritit virtual të rrëshqitjes (shtresëzuar)

Fshih shiritat natyreshmë të rrëshqitjes dhe vizat sllajdere pezullues me tërheqje në boshtet horizontal dhe vertikal.

## Shembull përdorimi

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrat dhe vlerat e kthyera

- `dom`: nylli pritës jashtëm me lartësi ose gjerësi të fiksuar
- `axis`: drejtimi i rrjedhjes, `'v'` (vertikale) ose `'h'` (orizontale)
- `cls`: emri shtesë i klasës së stileve
- Kthen `[inner, sync, unmount]`: kontejneri i përmbajtjes, funksioni për rillogaritjen e përmasave dhe funksioni për shkatërrimin
