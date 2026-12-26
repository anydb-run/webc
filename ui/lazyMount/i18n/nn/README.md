# Asynkron modulmontering og lastar med nytt forsøk

Vis [Load](../Load/) straks ved lasting, og vis ein nyprøveknapp ved feil. Etter avinstallering blir forseinkade resultat ignorerte.

## Viktige punkt ved integrering

Dei obligatoriske parametrane er verten og `loader(signal)`. Lastaren returnerer ein modul, og standardfunksjonen i modulen tek imot verten og kan returnere ein avinstalleringsfunksjon. Den valfrie `onReady()`-funksjonen blir køyrd når lastinga er lukkast eller ein nyprøveknapp er vist. `errTextGet()` leverer teksten til nyprøveknappen. Etter at avinstalleringsfunksjonen er kalla, blir forseinkade modular ikkje lenger montert.

## Døme på bruk

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Lastinga mislukkast, klikk for å prøve på nytt'
)
```

## Parameter og returverdiar

- `host`: node for monteringscontainer
- `loader`: modullastingsfunksjon som returnerer eit Promise `() => import(...)`, må ha standardeksport `(dom) => unmount`
- `onReady`: valfri fullføringstilbakekalling (vert utløyst etter vellukka montering eller etter at «prøv igjen»-knappen er rendra)
- `errTextGet`: valfri funksjon for å lese feiltekst `() => string`
- Returnerer oppryddingsfunksjonen `unmount()`, som avbryt uferdig lasting og avmonterer monterte delvisningar

## Last modul og data samstundes

`lazyView(host, load, render, failed?, onReady?, target?)` viser ei ventetilstand i ein dedikert behaldar. Ved kvart forsøk blir ein ny `AbortSignal` send til `load`. Ved lukke blir `render(result)` kalla, og denne kan returnere ein oppryddingsfunksjon. Dersom du treng ein tilpassa nyprøveknapp, sender du inn `failed(button, host)`. `target` spesifiserer noden som skal markerast som oppteken.

Kall `lazyDialog(card, load, render, failed?)` i renderingsreturkallet til [Box](../Box/). Dette fokuserer straks dialoggvindauget og markerer det med `aria-busy`. Overfør den returnerte oppryddingsfunksjonen til dialoggvindauget, slik at førespurnaden blir avbroten når det blir lukka.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
