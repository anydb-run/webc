# Nedräkning i cirkelform

En svart cirkelbåge blir kortare med tiden, och antalet återstående sekunder visas i mitten. Den kan placeras bredvid en knapptext eller användas fristående.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` returnerar en startfunktion och en avmonteringsfunktion. Vid start anropas en callback omedelbart, därefter uppdateras den en gång per sekund. När nedräkningen avslutas anropas `0` och cirkeln döljs.
- `init(seconds, end?)` tar emot det totala antalet sekunder och en valfri tidsstämpel för slutet (i millisekunder). Om sluttiden utelämnas börjar nedräkningen från nuvarande tidpunkt. För att återuppta en befintlig nedräkning skickas det ursprungliga antalet sekunder och sluttiden med, så att cirkelbågen behåller sin nuvarande status.
- Att anropa `init` igen ersätter den föregående nedräkningen. `init(0)` avslutar den omedelbart, och `unmount()` rensar timern och tar bort cirkeln.
