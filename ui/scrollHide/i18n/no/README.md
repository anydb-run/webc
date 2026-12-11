# Rull ned for å skjule, rull opp for å vise

Lytter til rullebevegelsens retning i beholderen, og utløser skjuling og visning av navigasjonsfeltet eller flytende verktøylinje med en debounce-terskel.

## Brukseksempel

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametere og returverdier

- `scroll_view`: Elementet som skal lyttes til for rullebevegelse
- `onChange(hide)`: Tilbakekall ved tilstandsendring; ved nedrulling som skjuler sendes `true`, ved opprulling som viser sendes `false`
- `offset = 48`: Øvre sikkerhetsterskel; vis alltid så lenge rulleavstanden ikke overstiger denne verdien
- `delta = 6`: Terskel for debounce-trinn; filtrerer bort små rystelser for å unngå hyppig flimring
- Returnerer oppryddingsfunksjonen `unmount()`, som brukes til å fjerne rullelytteren
