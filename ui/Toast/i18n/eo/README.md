# Stakita leĝera mesaĝa sciigbendo (subtenanta normalan kaj eraran staton)

En la supra dekstra angulo de la ekrano, montru mesaĝajn striojn stakite, kiujn oni povas permane fermi aŭ kiuj malaperas aŭtomate.

## Ekzemplo de uzo

```js
toast('Ŝanĝoj konservitaj', 3)
toastErr('Retpetado malsukcesis')
```

## Parametroj kaj elsendoj

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：montras la informbendon kaj donas `close()`-fermfunkcion; se `timeout_s = 0`, ne aŭtomate fermitas
- `toastErr(msg_or_render, timeout_s = 5, dom)`：montras ruĝan erar-stilan informbendon
- Defaŭlta elsendo sama kiel `toast`
