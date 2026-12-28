# Ruli malsupren kaŝas, ruli supren montras

Aŭskultu la direkton de la rula ujo; kun ŝanceliĝa sojlo aktivigu la kaŝan aŭ aperan staton de la naviga bendo aŭ laŭflota ilbendo.

## Ĉefaj punktoj de aliro

La nepre bezonataj parametroj estas la rula ujo kaj `onChange(hidden, floated)`. `offset` determinas la pozicion, kie komenciĝas la flosado; `delta` determinas, kiom da rulado necesas por ŝanĝi la videblecon. La kallbacko aktivigas nur kiam la stato ŝanĝiĝas; forlasante la paĝon, alvoku la resenditan mollenan funkcion.

## Uzekeemplo

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametroj kaj returnaj valoroj

- `scroll_view`: la rula aŭskula ujo-elemento
- `onChange(hide)`: statoŝanĝa revenfunkcio; pasigu `true` por kaŝo ĉe malsupraruliĝo, aŭ `false` por apero ĉe supraruliĝo
- `offset = 48`: supra sekura sojlo; ĉiam videbla, kiam la rula distanco ne superas ĉi tiun valoron
- `delta = 6`: ŝanceliĝa paŝsojlo; filtru etajn tremojn por eviti oftan briletadon
- Returnu la purigan funkcion `unmount()` por malkonekti la rulan aŭskultadon
