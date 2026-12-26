# Konfiguration von Seitenanfragen

Falls nur HTTP-Anfragen gesendet werden, führen Sie `webc add net` aus und konfigurieren Sie die Seite mit `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` akzeptiert nur vollständige HTTP- oder HTTPS-URL-Strings. Jede Anfrage übergibt lediglich einen Pfad, der mit einem einzelnen `/` beginnt, beispielsweise `apiUrl('/user')`. Ein Aufruf ohne konfigurierte URL führt zu einem Fehler.
- `setFetch(fn)` injiziert eine benutzerdefinierte Übertragungsfunktion `(url, init) => Promise<Response>`. `langFetch` ergänzt vor dem Senden den Sprach-Header.
- Der Callback von `setOnError(fn)` erhält die HTTP-Anfrageadresse sowie den Statuscode oder das Fehlerobjekt. Ein Rückgabewert ist nicht erforderlich. Ein manuell abgebrochener Vorgang löst keinen Fehler-Callback aus.

## Rückgabewerte der HTTP-Schnittstelle

`apiUrl(path)` gibt den zusammengesetzten vollständigen URL-String zurück. Alle folgenden Anfragefunktionen akzeptieren `(path, init?)` und senden standardmäßig Anmeldedaten sowie den aktuellen Sprach-Header. Das Ergebnis wird mit `await` gelesen.

- `fReq` gibt das ursprüngliche `Response`-Objekt zurück, dessen Antwort-Header oder -Stream gelesen werden können.
- `fTxt` gibt den Klartext als String zurück; bei leerem Inhalt wird ein leerer String geliefert.
- `fJson` gibt den geparsten JSON-Wert zurück; bei leerem Inhalt wird `undefined` geliefert, und bei ungültigem Format wird eine Parsing-Ausnahme ausgelöst.
- `fBin` gibt ein `Uint8Array` zurück, das sich zum Lesen binärer Daten wie Captchas eignet.
- `fRaw` gibt `[status, bytes]` zurück, also den numerischen Statuscode und ein `Uint8Array`. Es überspringt die einheitliche HTTP-Statusprüfung und den Fehler-Callback; Netzwerkfehler werden direkt ausgelöst.

Die ersten vier Funktionen nutzen gemeinsam die Fehlerbehandlung von `fReq`. Bei einem fehlgeschlagenen Netzwerkaufruf wird der ursprüngliche Fehler ausgelöst. Bei HTTP-Statuswerten von 2xx, 0, 301 oder 304 wird die Antwort zurückgegeben; bei anderen Statuswerten wird der Fehler-Callback ausgelöst und das ursprüngliche `Response`-Objekt geworfen.
