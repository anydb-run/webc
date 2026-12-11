# Rul ned for at skjule, rul op for at vise

Overvåg rullebeholderens retning og udløs med de-bounce-tærskel, at navigationslinjen eller den flydende værktøjslinje skjules eller vises.

## Brugseksempel

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametre og returværdier

- `scroll_view`: elementet, der overvåges for rullebevægelser
- `onChange(hide)`: callback ved tilstandsændring; send `true` ved nedadgående rullebevægelse (skjul) og `false` ved opadgående rullebevægelse (vis)
- `offset = 48`: øvre sikkerhedstærskel; vis altid, hvis rulleafstanden ikke overstiger denne værdi
- `delta = 6`: de-bounce-trin-tærskel; filtrer små rystelser for at undgå hyppig blinken
- Returnerer oprydningsfunktionen `unmount()`, der bruges til at fjerne rulleovervågningen
