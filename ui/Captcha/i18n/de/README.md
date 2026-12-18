# Mehrstufiges binäres Auswahl-Captcha

Ein auf dem binären Kodierungsprotokoll von `@i18n.site/icode` basierender Click-Captcha-Baustein, mit eingebautem Herausforderungsabruf über `POST /captcha`, Auffrischung am selben Ort bei Fehlschlag, Echtzeit-Sprachwechsel und FIFO-Serial-Queue für Pop-up-Fenster, kompatibel mit der serverseitigen Captcha-Middleware des `hix`-Frameworks und der aktiven Verifikation über `reqCap`.

- Einbindung: `Captcha(dom, onSubmit, opt_li?)` gibt eine Deinstallationsfunktion zurück. Über eine `POST`-Anfrage an `CAP_PATH` (Standard: `/captcha`) wird der `Challenge`-Frame abgerufen; nach Abschluss der Klickauswahl werden `(Seed, Vec<(u16, u16)>)` kodiert und `onSubmit(frame, signal)` aufgerufen: Bei Rückgabe eines `Uint8Array` wird die Herausforderung am selben Ort aufgefrischt, bei Rückgabe von `false` wird die Herausforderung erneut abgerufen, bei Rückgabe von `true` oder `undefined` wird der Abschlusszustand erreicht und `CAP_DONE` ausgelöst
- Pop-up: `captchaOpen(onSubmit, opt_li?)` führt das Captcha in einem Glas-Modal aus und leitet `onSubmit` weiter; nach Abschluss wird `true` zurückgegeben, beim Schließen des Pop-ups oder bei Abbruch durch ein externes `CAP_SIGNAL` wird `undefined` zurückgegeben
- Integration: `captchaSolver(opt_li?)` gibt einen FIFO-Serial-Queue-Processor für Pop-up-Fenster als `[handler, abort]` zurück; `captchaSolve` ist die Standardinstanz und kann direkt in `netConf([[NET_ON_CAPTCHA, captchaSolve]])` übergeben werden. Werden mehrere Captcha-Anfragen parallel ausgelöst, werden die Pop-up-Fenster in FIFO-Reihenfolge nacheinander geöffnet; wird eine in der Warteschlange stehende Anfrage durch ein `AbortSignal` abgebrochen, wird sie sofort verlassen, ohne das aktuelle Pop-up zu unterbrechen; wird der aktive Aufruf abgebrochen oder das Pop-up geschlossen, wird umgehend zum nächsten wartenden Element gewechselt
- Kodierung und Dekodierung: `js/codec.js` verwendet die von `@i18n.site/icode` exportierten Funktionen `challengeDecode` und `clickEncode`; Koordinaten werden direkt als Zahlenarray übergeben

## Optionskonstanten (`[[Schlüssel, Wert], ...]`)

- `CAP_PATH`: `POST`-Pfad oder Adresse zum Abrufen des Herausforderungs-Frames, Standard: `/captcha`
- `CAP_CHALLENGE`: Optionaler vorab geladener binärer Herausforderungs-Frame als `Uint8Array`; bei einer fehlerhaften Analyse wird automatisch auf `CAP_PATH` zurückgegriffen
- `CAP_DOM`: Optionaler Container-Knoten für die Einbindung des Pop-ups
- `CAP_SIGNAL`: Optionaler `AbortSignal`; beim Abbruch wird das Pop-up geschlossen und die laufende Anfrage storniert
- `CAP_DONE`: Optionaler Abschluss-Callback, der nach Ende der Erfolgsanzeige ausgelöst wird
- `SOLVER_FN` / `SOLVER_ABORT`: Konstanten für die Tupel-Indizes, die `captchaSolver()` zurückgibt
