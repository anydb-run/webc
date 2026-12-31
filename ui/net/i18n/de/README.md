# Konfiguration von Seitenanfragen

Führen Sie `webc add net` aus, um die Komponente zu installieren, und konfigurieren Sie die Anfrage-URL der Site mit `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` akzeptiert eine vollständige HTTP- oder HTTPS-URL als Zeichenkette. Anfragepfade beginnen mit einem einzelnen `/`, z. B. `apiUrl('/user')`. Ein Aufruf ohne konfigurierte URL löst einen Fehler aus.
- `setFetch(fn)` injiziert eine Transportfunktion `(url, init) => Promise<Response>`. `langFetch` ergänzt vor dem Senden die Sprach-Header.
- Die Callback-Funktion von `setOnError(fn)` erhält die Anfragen-URL sowie einen Statuscode oder ein Fehlerobjekt. Ein aktives Abbrechen löst den Fehler-Callback nicht aus.
- Rufen Sie beim Verlassen der Site `offError()` auf, um den Callback abzumelden, und `unset()`, um die URL-Bindung aufzulösen.

## Rückgabewerte der HTTP-Schnittstelle

`apiUrl(path)` gibt den zusammengesetzten vollständigen URL-String zurück. Alle folgenden Anfragefunktionen akzeptieren `(path, init?)` und senden standardmäßig Anmeldedaten sowie den aktuellen Sprach-Header. Das Ergebnis wird mit `await` gelesen.

- `fReq` gibt das ursprüngliche `Response`-Objekt zurück, dessen Antwort-Header oder -Stream gelesen werden können.
- `fTxt` gibt den Klartext als String zurück; bei leerem Inhalt wird ein leerer String geliefert.
- `fJson` gibt den geparsten JSON-Wert zurück; bei leerem Inhalt wird `undefined` geliefert, und bei ungültigem Format wird eine Parsing-Ausnahme ausgelöst.
- `fBin` gibt ein `Uint8Array` zurück, das sich zum Lesen binärer Daten wie Captchas eignet.
- `fRaw` gibt `[status, bytes]` zurück, also den numerischen Statuscode und ein `Uint8Array`. Es überspringt die einheitliche HTTP-Statusprüfung und den Fehler-Callback; Netzwerkfehler werden direkt ausgelöst.

Die ersten vier Funktionen nutzen gemeinsam die Fehlerbehandlung von `fReq`. Bei einem fehlgeschlagenen Netzwerkaufruf wird der ursprüngliche Fehler ausgelöst. Bei HTTP-Statuswerten von 2xx, 0, 301 oder 304 wird die Antwort zurückgegeben; bei anderen Statuswerten wird der Fehler-Callback ausgelöst und das ursprüngliche `Response`-Objekt geworfen.
