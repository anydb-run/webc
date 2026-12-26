# Stakita leĝera mesaĝa sciigbendo (subtenanta normalan kaj eraran staton)

En la supra dekstra angulo de la ekrano, montru mesaĝajn striojn stakite, kiujn oni povas permane fermi aŭ kiuj malaperas aŭtomate.

## Ĉefaj punktoj de integriĝo

Por unu teksto uzu `toast(msg)` aŭ `toastErr(msg)`. Kiam necesas enmetita ago, uzu `toastRender(render)`; `render(body, close)` povas redoni purigan funkcion. Por daŭra sciigo agordu la tempolimon al 0 kaj konservu la redonitan fermofunkcion, por voki ĝin ĉe la fino de la tasko.

## Ekzemplo de uzo

```js
toast('Ŝanĝoj konservitaj', 3)
toastRender((body, close) => {
  body.textContent = 'Ĝisendita enhavo'
  close()
})
toastErr('Retpetado malsukcesis')
```

## Parametroj kaj elsendoj

- `toast(msg, timeout_s = 5, dom = null)`：montras simple tekstan sciigan bendon kaj redonas la funkcion `close()` por fermi ĝin; kiam `timeout_s = 0`, ĝi ne fermiĝas aŭtomate
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` ĝisendas personan enhavon kaj redonas purigan funkcion
- `toastErr(msg, timeout_s = 5, dom = null)`：uzas la saman suban realigon; montras ruĝan tekstan sciigan bendon kun erara stilo
- Defaŭlta elsendo sama kiel `toast`
