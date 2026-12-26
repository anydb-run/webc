# Nebelflug-Captcha

Beobachten Sie die orange dynamische Legende auf der weißen Karte. Ziehen Sie den Jäger unten, um auf die fliegende Scheibe mit demselben Muster zu zielen, und gedrückt halten, um zu feuern. Halten Sie dieselbe fliegende Scheibe 300 Millisekunden lang im Ziel, wird ein Feld des Lebensbalkens abgezogen. Beim Loslassen, Wegziehen oder Zielwechsel prallt der nicht abgezogene Teil des Balkens zurück. Beim zweiten Abzug tauscht die fliegende Scheibe zufällig mit einer der vier anderen fliegenden Scheiben den Platz. Folgen Sie dem hellen Rand, um wieder auf das ursprüngliche Muster zu zielen – nach dem Abziehen von vier Feldern ist die Scheibe zerstört. Pro Runde: 25 Sekunden. Der Countdown-Balken wechselt von Grün auf Gelb, in den letzten 5 Sekunden auf Rot und blinkt leicht. Wird das falsche Ziel getroffen, die Überprüfung nicht bestanden oder die Zeit überschritten, zeigt die weiße Karte „Überprüfung nicht bestanden". Erst nach Klick auf „Nochmal spielen" wird eine neue Aufgabe geladen.

- Touchscreen: Zwei Finger gleichzeitig zum Zielen und Feuern verwenden. Desktop: Jäger per Maus ziehen, F gedrückt halten oder den Feuerknopf für Schüsse nutzen.
- Warten auf Aufgabenabruf, Legendenentdecodierung oder Einsendung über 8 Sekunden führt zum Abbruch des aktuellen Vorgangs. Erst ein Klick auf „Wiederholen" ruft eine neue Aufgabe ab. Bereits eingereichte Vorgänge werden nicht automatisch erneut gesendet.
- Verliert das Fenster den Fokus, werden Sampling und Rendering angehalten. Solange auf die Aktivierung gewartet wird, erscheint ein Startknopf. Nach erneuter Fokussierung geht es automatisch weiter. Der Countdown läuft weiter – bei bereits abgelaufener Zeit bleibt die Seite beim Zurückkommen auf der Retry-Seite.
- Der orange Pfeil zeigt auf die 2D-SVG-Legende. Das 3D-Partikelmuster in der fliegenden Scheibe rotiert ab einem zufälligen Startwinkel eine volle Umdrehung um die vertikale Achse und wird zyklisch angezeigt. Das Spiel wird über [Captcha3d](../Captcha3d) gerendert; beim Sprachenwechsel bleiben aktuelle Aufgabe, Zielposition und Fortschritt erhalten.

## Anbindung

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` gibt `[id, hint, field]` zurück. Die Aufgaben-ID ist 16 Byte groß, die Legende ist ein SVG-Blob, die Spieldaten ein Uint8Array.
- `submit(id, commands, trace, signal)` liefert `[PASS]` oder `[RETRY]` zurück. Fehlgeschlagene Antworten enthalten keine neue Aufgabe. Netzwerkfehler werden direkt ausgeworfen.
- `commands` – ein Byte alle 50 ms. Die Spuroptung ist `[Eingabetyp, Verstrichene ms, Stichprobepunkte]`; jeder Punkt enthält die Millisekunden seit der Übermittlung, die X- und Y-Koordinaten relativ zur Leinwand sowie eine Abbruchmarkierung. Nur während der Aktivphase dieser Aufgabe werden die Zeigerbewegungen der gesamten Seite erfasst, maximal 63 Punkte. Fehlen Bewegungseingaben, bleibt die Punktespalte leer.
- `unmount()` räumt Listener, Animationen, Legendenadresse und ausstehende Anfragen auf. Beim Schließen des Dialogs wird `false` zurückgegeben, bei bestandener Prüfung `true`.

Die lokale Demo ruft Wasm in einem Worker auf und eignet sich zum Ausprobieren der Bedienung. Für serverseitige Prüfung [Captcha.api](../Captcha.api) verwenden.
