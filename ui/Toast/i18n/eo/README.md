# Stakita leĝera mesaĝa sciigbendo (subtenanta normalan kaj eraran staton)

En la supra dekstra angulo de la ekrano stakite montriĝas mesaĝaj sciigbendoj, kiujn oni povas manu fermi kaj kiuj aŭtomate malaperas; kongruaj al Web kaj Lynx.

## Ekzemplo de uzo

```js
import { toast, toastErr } from './Toast/_.js'

toast('Ŝanĝoj konservitaj', 3)
toastErr('Retpetado malsukcesis')
```

## Parametroj kaj elsendoj

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：montras la informbendon kaj donas `close()`-fermfunkcion; se `timeout_s = 0`, ne aŭtomate fermitas
- `toastErr(msg_or_render, timeout_s = 5, dom)`：montras ruĝan erar-stilan informbendon
- Defaŭlta elsendo sama kiel `toast`
