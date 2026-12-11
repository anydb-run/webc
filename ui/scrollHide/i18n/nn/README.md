# Rulle ned for å skjule, rulle opp for å vise

Overvakar ruteretninga i rullebeholderen og, med ein debounce-terskel, utløyser in- og utfaling av navigeringsfeltet eller det flytande verktøyfeltet.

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
