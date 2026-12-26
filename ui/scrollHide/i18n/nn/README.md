# Rulle ned for å skjule, rulle opp for å vise

Overvakar ruteretninga i rullebeholderen og, med ein debounce-terskel, utløyser in- og utfaling av navigeringsfeltet eller det flytande verktøyfeltet.

## Viktige punkt for integrering

Dei obligatoriske parametrane er rullebehalaren og `onChange(hidden, floated)`. `offset` avgjer kvar flytinga startar, medan `delta` avgjer kor mykje ein må rulle før synleg status endrar seg. Tilbakekallet blir berre utløyst når statusen endrar seg, og når ein forlèt sida, kallar ein den returnerte funksjonen for å fjerne tilkoplinga.

## Brukarsempele

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrar og returverdiar

- `scroll_view`：Elementet for rulleovervaking
- `onChange(hide)`：Tilbakekall ved tilstandsendring; ved rulling ned (skjuling) sendast `true`, ved rulling opp (vising) sendast `false`
- `offset = 48`：Øvre tryggleiksterskel; når rulleavstanden ikkje overstig denne verdien, blir alt haldt vist
- `delta = 6`：Stegterskel for debounce; filtrerer bort små ristingar for å unngå hyppig blinking
- Returnerer oppryddingsfunksjonen `unmount()`, brukt til å fjerne rulleovervakinga
