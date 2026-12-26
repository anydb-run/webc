# Aŭskultado de eksteraj klakoj

Aŭskultas klakajn eventojn de la paĝo; kiam la klako ne okazas ene de la indikita radika nodo, la revenofunkcio ekigas. Uzeblas por fermi supermetitajn tavolojn kaj falmenuojn.

## Ĉefaj punktoj de aliro

Transdonu la radiknodon, kiu bezonas protekton, kaj `fn(event)`. Klakoj ene de la radiknodo kaj ĝiaj subnodoj estos ignorataj. Kiam la popaĵo fermiĝas, alvoku la redonitan malkonektan funkcion; kiam denove malfermiĝas, rekonektu, por eviti, ke jam kaŝita popaĵo plu respondu al klakoj.

## Ekzemplo de uzo

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametroj kaj revenvaloroj

- `root`: limigila ujo-nodo; klako ene de ĝi ne ekigos la revenofunkcion
- `fn(event)`: revenofunkcio ekigita per klako en ekstera regiono
- Returnas purigan funkcion por forigi la tutmondan klak-aŭskultadon
