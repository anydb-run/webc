# Vorladen von preload-Modulen

`preload(loader)` gibt `[load, peek]` zurück. Die Ladung beginnt erst beim ersten Aufruf von `load()`. Gleichzeitige Aufrufe für dasselbe Modul teilen sich ein gemeinsames Promise. Nach einem Fehlschlag wird beim nächsten Aufruf erneut geladen. `peek()` gibt das bereits geladene Modul synchron zurück; ist die Ladung noch nicht abgeschlossen, wird `undefined` zurückgegeben.

`onIntent(button, load)` lädt beim Zeigereintritt, beim Drücken oder bei Tastaturfokus vor und gibt eine Funktion zum Aufheben der Ereignisabhorchung zurück. Es empfiehlt sich, nur Module vorzuladen und erst nach einem Klick des Benutzers die Geschäftsdaten anzufordern. Zur Anzeige von Warte- und Wiederholungszuständen `lazyView` oder `lazyDialog` verwenden.

## Parameter und Exporte

- `loadCached(loader)` gibt eine Lade-Funktion zurück. Der erste Aufruf und gleichzeitige Aufrufe teilen sich dasselbe Promise. Bei Erfolg wird der gecachte Wert synchron zurückgegeben; bei einem Fehler kann der Vorgang wiederholt werden. Geeignet für Szenarien, in denen bereits geladene Komponenten synchron gemountet werden müssen.
- `loadOnce(loader)` gibt nur die Ladefunktion zurück und eignet sich für Schaltflächen und Pop-ups, bei denen kein synchroner Zugriff auf das Ergebnis erforderlich ist. Gleichzeitige Aufrufe teilen sich dasselbe Promise; nach einem Fehlschlag kann erneut versucht werden.
- `preload(loader)`: `loader()` gibt ein Promise oder ein abwartbares Modulimportergebnis zurück. `load()` gibt das gemeinsame Lade-Promise zurück. Ein Ladefehler leert den Cache, damit beim nächsten Versuch erneut geladen werden kann. `peek()` gibt das abgeschlossene Modul zurück.
- `onIntent(el, load)`: Horcht die Ereignisse `pointerenter`, `pointerdown` und `focus` von `el` ab und ruft `load()` auf. Es wird eine Funktion zum Aufheben der Abhorchung zurückgegeben. Bei Ereignisauslösung werden Ladefehler ignoriert; der formale Ladevorgang kann erneut durch Aufruf von `load()` gestartet werden, wobei Fehler behandelt werden können.
