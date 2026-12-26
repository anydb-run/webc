# Flüssigglas-Eingabefeld mit schwebenden Labels

Ein rein mit CSS umgesetztes Eingabefeld mit schwebenden Labels: Ohne Eingabe ist das Label zentriert und dient als Platzhalterhinweis; bei Fokus oder vorhandenen Inhalten wird es sanft verkleinert und nach oben geschoben. Zusätzlich wird eine leichtgewichtige Mounting-Funktion bereitgestellt, die beim Sprachwechsel Labels und Hinweise an Ort und Stelle aktualisiert, ohne Eingabeinhalte oder Fokus zu verlieren.

## Wichtige Punkte zur Anbindung

Zum Mounten ist nur der Container erforderlich. Standardmäßig wird ein leeres Textfeld generiert. `init(label, hint?)` legt das schwebende Label und den Fokus-Hinweis einmal fest. Eingabeinhalt, Pflichtfeld-Status und Deaktivierung werden direkt über das native Eingabefeld gesteuert. Vor dem Entfernen des Formulars `unmount()` aufrufen.

Für Passwörter kann [InputPassword](https://webc.site/zh/ui/InputPassword) verwendet werden, für Bestätigungs-Codes [InputCode](https://webc.site/zh/ui/InputCode). Sowohl das Passwortfeld als auch das an ein bestehendes Konto gebundene Bestätigungs-Code-Feld geben `[input, init, unmount]` zurück.

## Anwendungsbeispiel

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Auch in statischen HTML-Seiten kann die folgende Struktur direkt geschrieben werden, um die reinen CSS-Stile wiederzuverwenden:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Schnittstellen und Parameter

- `Input(dom, val = '', type = 'text', cls = '')`: Bindet `<label class="Input">` an `dom` und gibt `[ipt, init, unmount]` zurück
- `ipt`: Das native `<input>`-Element; `.value` kann direkt gelesen oder geschrieben werden, und `.disabled = true` kann gesetzt werden.
- `init(label, hint?)` aktualisiert den Text an Ort und Stelle, wobei der Eingabeinhalt und der Fokus erhalten bleiben. Wird der Hinweis weggelassen, wird der alte Hinweis entfernt, die für CSS-Statuswechsel erforderlichen Leerzeichen bleiben jedoch erhalten.
- `unmount()`: Entfernt das Node-Element und bereinigt alle Ressourcen.

## Stilklassen und Zustandsbeschreibungen

- `.Input`: Standardmäßig `52px` hohes Flüssigglas-Eingabefeld mit schwebendem Label; unterstützt RTL-logische Positionierung sowie einen Fokus-Lichtkreis beim Schweben.
- `.Input.Sm`: Kompakte Variante mit `42px` Höhe und `10px` abgerundeten Ecken, geeignet für Werkzeugleisten und kombinierte Formularzeilen.
- `.Input.Mono`: Wechselt den Eingabetext zur monospaced Schriftart `--font-mono`, während das Label weiterhin eine reguläre serifenlose Schrift beibehält.
- `.Input.Err`: Zustand bei Fehlerprüfung; Rahmen, Fokus-Lichtkreis, Cursor und schwebendes Label werden einheitlich auf Warnrot umgestellt.
- `input:disabled`: Zeigt automatisch einen durchscheinenden grauen Hintergrund im deaktivierte Zustand und einen deaktivierten Cursor an.

## Kombinierte Eingabefelder

- `.InputStack` ordnet Formularsteuerelemente vertikal an, sodass Fehlerhinweise direkt dem entsprechenden Eingabefeld folgen. Der Abstand kann über `--input-gap` angepasst werden.
- `.InputRow` lässt Eingabefelder nebeneinander mit Steuerelementen wie Ländervorwahlauswahl und Bestätigungs-Code-Buttons erscheinen, wobei das Eingabefeld die verbleibende Breite einnimmt.
- Standardmäßig wird `inputAction` aus `Input/action.js` importiert und in Kombination mit [Btn](https://webc.site/zh/ui/Btn) verwendet. `inputAction(dom, icon, value?, type?, cls?)` gibt `{ input, init, row, button, unmount }` zurück. Übergeben Sie den Klassenname des Schaltflächen-Icons und legen Sie anschließend den barrierefreien Namen sowie das Klickverhalten der Schaltfläche fest. Der Schalter zur Passwortanzeige und der Datumsauswähler verwenden dieselbe Struktur.
- Wird die Kombinationszeile zusätzlich mit `.InputGroup` versehen, wird der Fehlerhinweis unterhalb der gesamten Zeile angezeigt. Ländervorwahl, Bestätigungs-Code-Button und Schalter zur Passwortanzeige bleiben an ihrer Position.

## Fehlerhinweise

Während der Eingabe wird der alte Hinweis ausgeblendet. Bereits ausgefüllte Inhalte werden beim Verlieren des Fokus auf ihre Formatierung überprüft. Leere Pflichtfelder werden beim Absenden oder bei Aufruf von `reportValidity()` angezeigt. Treten in mehreren Feldern gleichzeitig Fehler auf, kehrt der Fokus zum ersten fehlerhaften Feld zurück. Der Hinweis wird über `aria-errormessage` mit dem Eingabefeld verknüpft, wobei das bereits vorhandene `aria-describedby` erhalten bleibt.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Der Benutzername darf kein @ enthalten' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Benutzername')
inputRequired(name)
```

- `inputRequired(input)` legt das Feld als Pflichtfeld fest. Bei normalen Textfeldern ohne benutzerdefinierte Formatierung werden zudem rein leere Eingaben blockiert. Bei Passwörtern bleiben vom Benutzer eingegebene Leerzeichen erhalten.
- `inputValidity(input, message, show?)` aktualisiert sofort die native Validierung und gibt den aktuell angezeigten Hinweis zurück. Übergeben Sie während der Eingabe `false`, um die Anzeige zu verzögern; in Szenarien, in denen sofortige Hinweise erforderlich sind, wie bei einer fehlerhaften Dateiauswahl, übergeben Sie `true`. Beim Wechsel der Sprache den dritten Parameter weglassen, um den Anzeigestatus beizubehalten. Ein leerer String löscht benutzerdefinierte Fehler; die native Pflichtfeld- und Formatprüfung bleibt weiterhin wirksam.
- `Input` bindet Hinweise automatisch. Bei eigenständigen nativen Steuerelementen kann nach dem Mounten `const unbind = inputFeedback(input)` aufgerufen werden, beispielsweise beim Avatar-Dateiauswähler. Vor dem Entfernen `unbind()` aufrufen.
- Für Ergebnisse, die von mehreren Feldern abhängen, kann mit `errorBox('EditError')` ein Hinweis auf Formarebene erstellt werden. Das Formular schreibt den Text bei einem Fehler hinein und löscht ihn bei erneuter Eingabe oder einem erneuten Versuch. Netzwerkfehler und Speicherfehler beeinflussen die native Gültigkeit der Felder nicht.
