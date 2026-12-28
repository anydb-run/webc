# Nedtelling i ringform

Den svarte buen blir kortere etter hvert som tiden går, og antallet gjenværende sekunder vises i senteret. Den kan plasseres ved siden av knappetekst eller brukes selvstendig.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` returnerer en startfunksjon og en avinstallasjonsfunksjon. Ved start kalles tilbakekallet umiddelbart, deretter oppdateres det én gang per sekund. Når nedtellingen er ferdig, kalles tilbakekallet med `0` og ringen skjules.
- `init(seconds, end?)` mottar det totale antallet sekunder og et valgfritt sluttidsstempel (i millisekunder). Hvis sluttiden utelates, starter nedtellingen fra nåværende tidspunkt. Når en eksisterende nedtelling gjenopptas, sendes det opprinnelige antallet sekunder og sluttiden, slik at buen beholder sin nåværende fremdrift.
- Et nytt anrop av `init` erstatter den forrige nedtellingen. `init(0)` avslutter den umiddelbart, og `unmount()` sletter timeutløperen og fjerner ringen.
