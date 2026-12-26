---
publish: false
---

# Binäre Schnittstelle für den Flug-Verifizierungscode

Führen Sie im Stammverzeichnis von WebC `bun run captcha` aus, um den lokalen Bun-Dienst zu starten. Demo und Server verwenden dieselbe Wasm-Datei.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Die Aufgabenabholung erfolgt per POST an `/captcha`. Die Antwort enthält nacheinander eine 16-Byte-Aufgaben-ID, eine 2-Byte-SVG-Länge, die SVG und 4333 Byte Spieldaten. Die Spieldaten bestehen aus einem 8-Byte-Bewegungsseed, 5 Byte Startausrichtung und 4320 Byte verflochtenen Partikeldaten. Jede fliegende Scheibe umfasst 288 Partikel, wobei jedes Partikel mit drei Byte die dreidimensionale Position und die Helligkeit darstellt. Der Server spielt anhand des im Ticket gespeicherten Seeds Patrouille, Treffererhaltung und Teleportationen nach; der Client muss keine Positionen oder Teleport-Events übermitteln.
- Die Prüfung wird über `/captcha/verify` mit Aufgaben-ID, 2 Byte Operanden, 4 Byte Trajektoriendeskriptor, framegenauen Operationen und Trajektorien eingereicht. Feste 20 Schritte pro Sekunde, maximal 500 Schritte und 63 Trajektorienpunkte. 22 Byte Header plus Operationen und Trajektorien, das Gesamtpaket maximal 837 Byte. Der Client sendet einen unkomprimierten binären Anfragekörper mit `Content-Length`. Das höchstwertige Bit jeder Operation bezeichnet den Abzug, die verbleibenden 7 Bit die Gleitbahnposition.
- Mehrbyte-Ganzzahlen sind Little-Endian, der Medientyp ist `application/octet-stream`. Bei unterstütztem gzip werden die Antworten komprimiert. Bestandene Prüfung liefert 204, nicht bestandene 422 – beide ohne Antwortkörper. Erst nach einem Klick auf „Erneut versuchen" holt der Client eine neue Aufgabe ab. Jedes Ticket wird nur einmal verifiziert.
- Der Bun-Server setzt `maxRequestBodySize` auf 837. Die Prüfungsroute lehnt Anfragen ohne Länge (411), überlange Anfragen (413) und Anfragen mit Content-Encoding (415) ab. Wasm prüft vor der Wiedergabe Schrittzahl, Laufzeit und Gesamtlänge.
- Der Server liest über den optionalen Callback `onTrace` das Objekt `{ id, commands, trace, passed }` aus. Die Demo speichert das Ticket in-Process und ist nicht an eine Geschäfts-Sitzung angebunden.
