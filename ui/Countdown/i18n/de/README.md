# Kreisförmiger Countdown

Ein schwarzer Kreisbogen verkürzt sich mit der Zeit, während in der Mitte die verbleibenden Sekunden angezeigt werden. Er kann neben Button-Text platziert oder auch eigenständig verwendet werden.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` gibt eine Startfunktion und eine Deinstallationsfunktion zurück. Beim Start wird sofort ein Callback ausgelöst, danach erfolgt eine Aktualisierung pro Sekunde. Am Ende wird `0` als Callback übergeben und der Kreis ausgeblendet.
- `init(seconds, end?)` akzeptiert die Gesamtsekundenzahl sowie einen optionalen Endzeitstempel (in Millisekunden). Wird der Endzeitstempel weggelassen, beginnt der Countdown ab dem aktuellen Zeitpunkt. Beim Fortsetzen eines bestehenden Countdowns werden die ursprüngliche Gesamtsekundenzahl und der Endzeitstempel übergeben, sodass der Kreisbogen seinen aktuellen Fortschritt beibehält.
- Ein erneuter Aufruf von `init` ersetzt den vorherigen Countdown. `init(0)` beendet den Countdown sofort, während `unmount()` den Timer löscht und den Kreis entfernt.
