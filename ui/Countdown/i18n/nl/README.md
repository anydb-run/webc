# Ringvormige afteller

De zwarte boog wordt naarmate de tijd verstrijkt korter; in het midden wordt het resterende aantal seconden weergegeven. Kan naast knoptekst worden geplaatst of zelfstandig worden gebruikt.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` retourneert een startfunctie en een unmountfunctie. Bij start wordt de callback onmiddellijk aangeroepen; daarna wordt de weergave elke seconde bijgewerkt. Bij het einde wordt de callback met `0` aangeroepen en wordt de ring verborgen.
- `init(seconds, end?)` accepteert het totale aantal seconden en een optionele eindtijdstempel (in milliseconden). Als de eindtijd wordt weggelaten, begint de telling vanaf nu. Om een lopende aftelling te herstellen, geef je het oorspronkelijke aantal seconden en de eindtijd door; de boog behoudt dan de huidige voortgang.
- Een nieuwe aanroep van `init` vervangt de vorige telling. `init(0)` beëindigt de aftelling onmiddellijk; `unmount()` verwijdert de timer en de ring.
