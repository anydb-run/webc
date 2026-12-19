# Hix-Anfragen für Captcha-Zugriff

Das Rust-Backend von [hix](https://crates.io/crates/hix) verarbeitet Captcha-Anfragen mit [hix_captcha](https://crates.io/crates/hix_captcha) und stellt Aufgaben sowie Überprüfungen über [captcha_verify](https://crates.io/crates/captcha_verify) bereit. Auf der Frontend-Seite führt `webc add Captcha.hix` die Captcha-Komponente und die erforderlichen Netzwerkabhängigkeiten zugleich ein.

## Lokale Demonstration

Führen Sie im Verzeichnis `demo` des Hix-Repositorys `./build.sh` aus und anschließend `PORT=18762 ./target/debug/hix_demo`. Die interaktive Demonstration auf dieser Seite ruft über `POST /captcha` eine echte Aufgabe ab und zeigt die Bildgröße sowie die WebP-Dateigröße an. Nach dem vollständigen Ausfüllen wird `todo.verify` aufgerufen und die Antwort von Rust überprüft. Bei einer falschen Antwort wird eine neue Aufgabe geliefert, während die To-do-Daten unverändert bleiben.

Wenn Sie die Funktion ausschließlich im Browser ausprobieren möchten, öffnen Sie die Offline-Demonstration von [Captcha](https://webc.site/zh/ui/Captcha).

## Standardkonfiguration für die gesamte Website

Nach dem Ausführen von `webc add api` wird [init(url)](https://webc.site/zh/ui/api) aufgerufen. `ui/Captcha.hix/default.js` ist bereits an das Captcha-Pop-up gebunden. Es ist lediglich für die Konfiguration der Aufgabenabruffunktion zuständig; die Antwort wird vom Adapter an den ursprünglichen RPC zurückgegeben.

Anfragen, die eine Überprüfung erfordern, werden nacheinander in eine Warteschlange gestellt. Das Pop-up wird erst geöffnet und die Captcha-Komponente erst geladen, wenn die aktuelle Anfrage an der Reihe ist; währenddessen wird `Load` angezeigt. Wird die Anfrage abgebrochen oder die Website abgemeldet, werden bereits abgelaufene Captchas nicht mehr angezeigt.

## Captcha separat aktivieren

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Aufgabenabruf anpassen

Bearbeiten Sie `ui/Captcha.hix/default.js`. Mit `init(fetchChallenge)` wird die Aufgabenabruffunktion registriert, die eine Abmeldefunktion zurückgibt. Die Standardfunktion `load(signal)` empfängt ein `AbortSignal` und gibt ein `Promise<Uint8Array>` zurück.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Auswählen durch Leuchtstreifen

Standardmäßig gibt es pro Aufgabe eine Runde. Die Komponente übergibt das vom Server zurückgegebene animierte WebP direkt an den Browser zur Wiedergabe, wobei nacheinander drei Hinweis-Symbole angezeigt werden. Nachdem der Benutzer alle Punkte ausgewählt hat, kodiert der Adapter die Aufgabenkennung und die Koordinaten des Originalbilds als Antwort und wiederholt den aktuellen Aufruf. Beim Wechsel der Aufgabe werden die temporären Adressen des vorherigen Animations- und Hinweises freigegeben.

## Ergebnisse beim Aufgabenabruf und -einreichen

- Der Antwortkörper von `POST /captcha` enthält die binäre Aufgabe im hix-Format. Der Adapter dekodiert sie zu `[seed, round_li, width, height]` und übergibt sie an [Captcha](https://webc.site/zh/ui/Captcha). Bei einem fehlerhaften Anfragevorgang wird ein Fehler ausgelöst.
- `send(answer)` wiederholt den ursprünglichen RPC mit der kodierten Antwort. Trifft das System erneut auf ein Captcha, werden die Aufgabenbytes zurückgegeben; ein leeres Byte-Array signalisiert, dass eine neue Aufgabe abgerufen werden muss. Ein Rückgabewert von `true` bedeutet, dass der Captcha-Prozess abgeschlossen ist; das Geschäftsergebnis oder der Fehler des ursprünglichen RPC wird weiterhin vom ursprünglichen Aufrufer empfangen.
- Bei normalen oder gestreamten Anfragen wird beim Empfang von `STATE_CAPTCHA` im ersten Frame automatisch ein Pop-up geöffnet. Eine bereits vorhandene Aufgabe wird direkt angezeigt; nur wenn keine Aufgabe vorliegt oder auf „Aktualisieren" geklickt wird, erfolgt eine Anfrage an `POST https://api.example.com/v1/captcha`.
- Der Client wiederholt den ursprünglichen Aufruf separat und schreibt die Antwort in das Feld `extra_li` des Anfragekörpers, wobei der Typ `EXTRA_CAPTCHA_ANSWER` ist. Die Antwort wird direkt als Binärdaten verwendet; andere Erweiterungen bleiben unverändert. Bei einer falschen Antwort wird im selben Pop-up eine neue Aufgabe angezeigt. Wenn eine Überprüfung vor dem Senden der Geschäftsanfrage erforderlich ist, rufen Sie `reqCap` oder `streamCap` auf.
- Mehrere Anfragen öffnen nacheinander Pop-ups, wobei jede ihre eigene Antwort einreicht. Beim Schließen eines Pop-ups wird die zugehörige Anfrage mit `AbortError` beendet. Vor dem Wechsel der Website rufen Sie `unset()` auf, um das Pop-up zu schließen, die Warteschlange zu annullieren und die Konfiguration zu entfernen.
