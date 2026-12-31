# Animationsfortschritt und Easing

Berechnet Glyphe, Positionen und Opazitäten auf derselben Zeitleiste. Funktionen werden bei Bedarf importiert; kein Canvas oder Grafikgerät erforderlich.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` begrenzt den Wert auf 0 bis 1. `smooth(x)` für Werte in diesem Bereich verlangsamt die Änderung an beiden Enden.
- `progress(x, start, end)` gibt den auf 0 bis 1 begrenzten linearen Fortschritt zurück. `ramp` nimmt dieselben Parameter und liefert den geglätteten Fortschritt. Vertausche Start- und Endwert, um in umgekehrter Richtung abzuspielen. Bei gleichen Werten springt der Fortschritt zu diesem Zeitpunkt von 0 direkt auf 1.
- `press(x, start, end, power = 2.2)` liefert den mit Potenzenkurve beschleunigten Press-Verlauf – sanfter Anlauf im Anfangsabschnitt, beschleunigte Positionierung im Endabschnitt. Je größer `power`, desto entschiedener der Anschlag vor dem Kontakt.
- `settle(t, damping = 18, freq = 34)` liefert den gedämpften Sinusstoßimpuls nach dem Kontaktzeitpunkt. Bei `t <= 0` wird 0 zurückgegeben – gut geeignet zum Überlagern eines leichten Absinkens oder einer Rückstellung in der Zielposition.
- `mix(a, b, u)` interpoliert proportional. Weicht der Faktor außerhalb von 0 bis 1 aus, wird die Interpolation in gleicher Richtung fortgeführt.
- `follow(from, to, rate, dt, eps = 0)` nähert sich dem Ziel exponentiell anhand der vergangen Sekunden `dt`. Ein größerer positiver `rate`-Wert beschleunigt das Folgen. Mit positivem `eps` wird das Ziel direkt zurückgegeben, sobald der Restabstand darunter liegt – praktisch, um Aktualisierungen zu beenden.
- `TURN` entspricht der Bogenlänge einer vollen Umdrehung.

Die Funktionen speichern keinen Wiedergabezustand, erzeugen keine Timer und erfordern keine Aufräumung.
