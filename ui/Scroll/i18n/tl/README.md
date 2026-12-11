# Magaan na virtual na nakaapatong scrollbar container

Itago ang orihinal na scrollbar at iguhit ang mga nakaangat na maaaring i-drag na slider sa parehong horizontal at vertical na axis.

## Mga Halimbawang Pagamit

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Mga Parametro at Return Value

- `dom`: Panlabas na may fixed na taas o lapad na host node
- `axis`: Direksyon ng pag-scroll, `'v'` (berikal) o `'h'` (pahalang)
- `cls`: Dagdag na class ng istilo
- Magbalik ng `[inner, sync, unmount]`：lugar ng nilalaman, function para muling kalkulahin ang sukat, at function para sirain
