# Lichtpunkt-Selektions-Captcha

Klicken Sie gemäß der obigen Anweisung nacheinander drei Formen in der fließenden Sternennebel-Oberfläche an. Durch Klicken auf bereits markierte Zahlen können der aktuelle und alle nachfolgenden Klicks rückgängig gemacht werden. Mit dem Aktualisieren-Symbol können Sie eine neue Aufgabe aufrufen.

Führen Sie `webc add Captcha` aus, um die Komponente zu installieren. Über Callbacks werden Aufgaben und Überprüfungsergebnisse bereitgestellt. Bei Verwendung des [hix](https://crates.io/crates/hix)-Backends führen Sie direkt `webc add Captcha.hix` aus. Siehe [Captcha-Anbindung](https://webc.site/zh/ui/Captcha.hix).

## Standardanbindung

Nachdem Sie mit [api](https://webc.site/zh/ui/api) die globalen Anfragen initialisiert haben, lädt `Captcha.hix/default.js` automatisch eine Aufgabe, öffnet [Box](https://webc.site/zh/ui/Box) und wiederholt die ursprüngliche Anfrage mit der Antwort. Die Seite muss keine Popups mehr erstellen oder Absendefunktionen registrieren.

## Unabhängige Anbindung

Sowohl das Laden der Aufgabe als auch das Absenden sind zwingend erforderlich. Jede Überprüfung wird unabhängig initialisiert.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Rückgabewerte von Aufgabenabruf und Überprüfung

Beide Callbacks können direkt ein Array zurückgeben oder asynchron dasselbe Array liefern. Konstanten werden aus `./ui/Captcha/_.js` importiert.

- `load(signal)` gibt eine Aufgabe als `[seed, round_li, width, height]` zurück. `seed` ist die Aufgabenkennung, die beim Absenden unverändert zurückgesendet wird; Breite und Höhe entsprechen den Pixeln des Originalbildes.
- In `round_li` besteht jede Runde aus `[kind, hint_li, image]`. Der `kind`-Wert der Selektionsaufgabe ist `KIND_ICON` (Nummer 1). `hint_li` enthält die SVG-Blobs in Klickreihenfolge; die Anzahl der Klicks entspricht `hint_li.length`. `image` ist der animierte WebP-Blob.
- `submit(seed, click_li, signal)` empfängt die nach Runden zusammengefassten Koordinaten des Originalbildes `[[x, y], ...]`. Bei Erfolg wird `[PASS]` zurückgegeben. Bei einer falschen Antwort wird `[RETRY]` zurückgegeben, woraufhin die Komponente `load` erneut aufruft. Wird `[RETRY, next]` zurückgegeben, wird direkt die nächste Aufgabe angezeigt. `next` hat dasselbe Format wie die Rückgabe von `load`.
- Bei Anfragefehlern wird ein Fehler ausgelöst. Eine noch eingehängte Komponente wartet 3 Sekunden, bevor sie eine neue Aufgabe lädt. Beide Callbacks erhalten ein `AbortSignal`; beim Entfernen wird die laufende Anfrage abgebrochen.

## Einhängen und Popups

- `mount(dom, onDone?, challenge?)` gibt eine Funktion zum Entfernen zurück. Nach erfolgreicher Überprüfung wird `onDone()` aufgerufen.
- `open(signal?, challenge?, dom?)` öffnet das gebundene Popup. Nach erfolgreicher Überprüfung wird `true` zurückgegeben, bei Schließen oder Abbruch `false`. Es können bereits vorhandene Aufgaben und ein bestimmter Popup-Container übergeben werden.
- Für die Einbettung verwenden Sie `const unmount = mount(dom, onDone)` und rufen beim Verlassen der Seite `unmount()` auf.
- Für reine Einbettung kann auch der Standardexport `Captcha(dom, load, submit, onDone?, challenge?)` verwendet werden; Aufgabenabruf- und Absendefunktionen werden ebenfalls nach Position übergeben.
- Durch Übergeben eines bereits dekodierten `challenge` kann der erste Aufgabenabruf übersprungen werden.

## Lokale Demonstration

Die Demonstration lädt statische Dateien aus dem Verzeichnis `/captcha/` der Website und führt im Web Worker denselben Rust-Code wie der Server aus. Layout, Partikelzeichnung, Kodierung der animierten WebP-Dateien und Überprüfung der Klicks erfolgen vollständig im Browser, ohne Anbindung an eine Geschäfts-API.

Die Einbettung und das Popup verwalten jeweils ihre eigene aktuelle Aufgabe. Ein Aktualisieren ersetzt die alte Aufgabe; bei falscher Antwort oder Ablauf wird eine neue Aufgabe generiert. Das Schließen des Popups oder das Entfernen der Komponente beendet den zugehörigen Worker.

Beim Aktualisieren der Demonstration führen Sie im Verzeichnis `captcha_verify` `./wasm.sh` und `bun tests/wasm.js` aus und kopieren `captcha_verify.js` sowie `captcha_verify_bg.wasm` aus `npm/` zusammen in das Verzeichnis `public/captcha/` Ihrer Website.

Bei der produktiven Anbindung generiert der Server die Aufgaben und Überprüfungsergebnisse. Der Browser spielt die empfangene Animation direkt ab. Die Komponente rechnet lediglich die Koordinaten des Aufgabenbereichs in die des Originalbildes um; Skalierung oder Zeilenumbrüche werden bei der Berechnung der Klickpositionen nicht berücksichtigt.
