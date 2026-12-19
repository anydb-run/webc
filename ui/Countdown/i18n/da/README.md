# Cirkulær nedtælling

Den sorte cirkelbue krymper med tiden, mens centrum viser de resterende sekunder. Den kan placeres ved siden af en knaps tekst eller bruges selvstændigt.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` returnerer en startfunktion og en afinstallationsfunktion. Ved start udføres callbacken med det samme, herefter opdateres den én gang per sekund, og ved afslutning udføres callbacken med `0`, hvorefter ringen skjules.
- `init(seconds, end?)` tager det samlede antal sekunder og et valgfrit afslutningstidstempel (i millisekunder). Hvis afslutningstidspunktet udelades, starter nedtællingen med det samme. Ved genoptagelse af en eksisterende nedtælling angives det oprindelige antal sekunder og afslutningstidspunktet, så cirkelbuen bevarer sin nuværende fremdrift.
- En ny kaldning af `init` erstatter den foregående nedtælling. `init(0)` afslutter med det samme, og `unmount()` rydder timeren og fjerner ringen.
