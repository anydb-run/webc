---
publish: false
---

# Kristall-UFOs und Kurvenbahn-Jäger

Das Indie-Spiel zeigt fünf UFOs. Ziehe den Jäger zum Zielen und halte gedrückt zum Feuern. Jeder Treffer verbraucht eine Energiestufe; die UFOs weichen seitlich aus.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` ist eine 5761-Byte-Datenmenge, die vom Generator-Endpunkt erzeugt wird und die Anfangsphase der Bewegung sowie intervertiert gespeicherte Musterhelligkeiten enthält. Die Komponente greift weder auf die Lösung, die Legende noch auf das Netzwerk zu.
- `onBreak(commands, input, x, y)` empfängt das Eingabe-Protokoll, den Eingangstyp und die Zerstörungsposition. Das Koordinatensystem ist 1000 × 1200. Ein Timeout löst `onExpire()` aus. Es wird jeweils nur eines der beiden Ereignisse ausgelöst.
- `setActive(false)` hebt die Tastenbelegung auf und stoppt die Darstellung; die Zeit läuft weiter. Zum Abbauen `drop()` verwenden.
- WebGPU rendert Nebelgalaxien, Kristallreflexionen und die UFO-Rumpfhülle. Bei reduzierten dynamischen Effekten, Device Loss oder fehlendem WebGPU bleiben flache UFOs, Muster und identische Steuerung erhalten.
- Die Texte stammen aus dem Komponentenwörterbuch. Schiene und Anleitung teilen den horizontalen Mittelpunkt. Beim Sprachwechsel werden Text, Accessibility-Labels und Countdown-Zahlen an Ort und Stelle aktualisiert.
