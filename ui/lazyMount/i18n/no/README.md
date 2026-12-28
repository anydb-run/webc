# Asynkron modulmontering og gjenoppsøkningslaster

Vis [Load](../Load/) umiddelbart ved lasting, og vis en knapp for å prøve igjen ved feil. Etter avinstallering ignoreres resultater som kommer for sent.

## Viktige punkter for integrasjon

De obligatoriske parameterne er verten og `loader(signal)`. Lasteren returnerer et modul, og modullets standardfunksjon tar imot verten og kan returnere en avinstalleringsfunksjon. Den valgfrie `onReady()`-funksjonen kjøres enten når lastinga lykkes eller når knappen for å prøve igjen vises. `errTextGet()` gir teksten for å prøve igjen. Etter at avinstalleringsfunksjonen er kalt, monteres ikke moduler som kommer for sent lenger.

## Brukseksempel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Lasting mislyktes, klikk for å prøve igjen'
)
```

## Parametere og returverdier

- `host`: Beholdernoden for montering
- `loader`: Modulinnlastingsfunksjon som returnerer et Promise `() => import(...)`, med standardeksport `(dom) => unmount`
- `onReady`: Valgfri ferdighetscallback som utløses etter vellykket montering eller gjengivelse av gjenoppsøkningsknappen
- `errTextGet`: Valgfri funksjon for å hente feilmelding `() => string`
- Returnerer en `unmount()`-ryddingsfunksjon som avbryter uferdig innlasting og avmonterer allerede monterte barnvisninger

## Last moduler og data samtidig

`lazyView(host, load, render, failed?, onReady?, target?)` viser en ventetilstand i en dedikert beholder. Hvert forsøk sender en ny `AbortSignal` til `load`. Ved suksess kalles `render(result)`, som kan returnere en oppryddingsfunksjon. Hvis du trenger en tilpasset knapp for å prøve igjen, sender du inn `failed(button, host)`. `target` angir noden som skal merkes som opptatt.

Kall `lazyDialog(card, load, render, failed?)` i renderingsreturkallet til [Box](../Box/). Dette fokuserer øyeblikkelig på dialogvinduet og markerer det med `aria-busy`. Gi oppryddingsfunksjonen som returneres til dialogvinduet, slik at forespørselen kan avbrytes når det lukkes.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
