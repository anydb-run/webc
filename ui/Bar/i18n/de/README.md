# Verzögert erscheinende obere Fortschrittsleiste zum Aktualisieren (unterstützt Idempotenz für einzelne Instanzen und gleichzeitige Zählung)

Zeigt eine verzögert erscheinende Lade-Fortschrittsleiste am oberen Rand des Viewports an. Standardmäßig beträgt die Verzögerung 200 Millisekunden, um das Flackern bei schnellen Anfragen zu vermeiden. Mehrere gleichzeitige Aufrufe werden automatisch zu einer einzigen Fortschrittsleiste zusammengefasst.

## Integration im Überblick

Einen einzelnen asynchronen Task können Sie direkt an `barRun(fn)` übergeben – wird die Ausführung abgeschlossen oder wird ein Fehler geworfen, wird die Zeitmessung in beiden Fällen gestoppt. Bei manueller Integration müssen Sie bei jedem `barStart()`-Aufruf den eigenen `done`-Wert speichern. Übergeben Sie beispielsweise `() => barStart()` an `setOnStart` des [Routers](https://webc.site/zh/ui/router) – der Router ruft ihn beim Ende der aktuellen Navigation auf.

## Anwendungsbeispiel

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parameter und Exporte

- `barStart(delay_ms = 200, host = null)` startet eine Ladezählung und gibt eine idempotente `done()`-Funktion zum Beenden zurück. Mehrfaches Aufrufen von `done()` ist sicher
- `barRun(fn, delay_ms = 200, host = null)` kapselt eine asynchrone Aufgabe, startet und stoppt die Fortschrittsleiste automatisch und gibt das Ergebnis der Aufgabe zurück
- `barDone(host)` erzwingt den Abschluss und entfernt die Fortschrittsleiste auf dem angegebenen Host
- `delay_ms` Verzögerung in Millisekunden bis zum Erscheinen, `0` bedeutet sofortiges Erscheinen
- `host` Container-Knoten, an dem die Leiste angehängt wird, Standard ist `document.body`
- Der Standardexport entspricht `barStart`
