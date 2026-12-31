# Kontoeinstellungen nach Bedarf kombinieren

Erstellen Sie mit `init(load)` die Einstellungsseite und fügen Sie die Felder in der gewünschten Anzeigereihenfolge mit `push` hinzu. Jede Instanz wird unabhängig konfiguriert; nicht hinzugefügte Felder werden nicht angezeigt. Für eine minimale Konfiguration ist nur ein Feld erforderlich.

```js
const settings = init(load).push(nameField(rename))
```

Beim Öffnen der Einstellungsseite wird zunächst `Load` angezeigt. Sobald die Daten bereitstehen, wird die Übersicht dargestellt. Das Menü und das Bestätigungsdialogfeld zum Löschen werden erst beim Öffnen der Kontaktliste geladen; während des Ladevorgangs wird `Load` angezeigt. Die zugehörigen Eingabefelder für Handynummern, Bestätigungs

Der Schalter „Vorhandener Avatar" in der Demo dient dem Vergleich der beiden Einstiegspunkte Upload und Zuschneiden. Nach Abschalten und erneutem Einschalten wird der zuletzt gespeicherte Avatar wiederhergestellt. Der Schalter beeinflusst nur die Demo; im produktiven Betrieb wird der Anzeigezustand durch die Avatar-URL im Profil bestimmt.

## Kombiniertes Feld

`push(...field_li)` gibt dieselbe Mount-Funktion zurück und unterstützt methodenkettenartige Aufrufe. Während die Seite geöffnet ist, können Felder nachträglich hinzugefügt werden; bestehende Eingaben und die Countdown-Timer für Bestätigungs-Codes bleiben dabei erhalten.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` ist das `init` von [Auth](https://webc.site/zh/ui/Auth). Alternativ kann direkt `const unmount = settings(dom, uid, onSaved, onBack)` aufgerufen werden. Wenn `onBack` übergeben wird, zeigt die Startseite eine Rück-Taste. Nach erfolgreichem Speichern wird der optionale `onSaved`-Callback aufgerufen, um den externen Kontenbereich zur Aktualisierung zu veranlassen. Beim Verlassen der Seite wird `unmount()` aufgerufen.

## Bearbeitungsmodi

- Ohne Avatar wird der Text „Avatar" angezeigt; durch Tippen auf den Text oder den Bleistift lässt sich ein Bild direkt auswählen. Bei vorhandenem Avatar führt Tippen auf das Bild oder den Bleistift in den [ImgCrop](https://webc.site/zh/ui/ImgCrop)-Ablauf, wo neu zugeschnitten oder ein anderes Bild gewählt werden kann. Der Avatar wird erst nach dem Speichern aktualisiert.
- Der Benutzername wird über [InlineEdit](https://webc.site/zh/ui/InlineEdit) an Ort und Stelle bearbeitet. Enter speichert, Esc bricht ab.
- Passwort und Kontaktangaben werden auf separaten Seiten bearbeitet. Unbestätigte Änderungen werden beim Zurückkehren verworfen. Die Einstellungsoberseite zeigt nur die primäre E-Mail-Adresse und die primäre Telefonnummer.

## Profil laden

`load(uid, signal)` gibt `[Benutzername, E-Mail-Liste, Telefonnummern-Liste, Avatar-URL, Passwort gesetzt]` zurück. Jeder Kontakteintrag hat die Form `[Wert, ist primär]`. Pro Kontakttyp gibt es jeweils genau einen primären Eintrag; leere Listen werden als `[]` übergeben, ein fehlender Avatar als leere Zeichenkette. Das Passwort darf nicht zurückgegeben werden.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` ist die Benutzer-ID des Kontoeintrags, für den die Einstellungen geöffnet wurden; sie kann von der aktuellen Account-ID abweichen. Der Server muss anhand dieser ID den Anmelde- und Berechtigungszustand prüfen. Bei Fehlschlägen kann das Laden wiederholt werden; beim Verlassen der Einstellungsseite wird das Laden abgebrochen und verspätete Ergebnisse ignoriert.

## Profil speichern

Callbacks können das Ergebnis direkt liefern oder ein Promise zurückgeben. Ausgenommen von Upload und Versand von Bestätigungs-Codes gilt: Bei erfolgreichem Speichern wird `1` zurückgegeben, bei Ablehnung `0`, bei Ausnahmen wird der Fehler direkt weitergeworfen. Bei Fehlschlägen bleiben die eingegebenen Werte erhalten. Doppelte Absendungen während des Speichervorgangs sind unterbunden. Nach dem Schließen oder der Rückkehr werden bereits eingereichte Operationen fortgeführt; bei Erfolg erfolgt weiterhin die externe Aktualisierungsbenachrichtigung.

- `rename(uid, name)` speichert den Benutzernamen mit entferntem führenden und nachstehenden Leerzeichen; er entspricht dem Anzeigenamen in der Kontenliste.
- `upload(uid, file)` erwartet eine zugeschnittene 512 × 512 PNG-Datei. Bei Erfolg wird eine anzeigbare Avatar-URL zurückgegeben, bei Fehlschlag eine leere Zeichenkette. Über `avatarField(upload, renderAvatar)` lässt sich die Avatar-Anzeige anpassen; `renderAvatar(dom, url)` gibt die Unmount-Funktion zurück. Die Avatar-URL muss vom Canvas lesbar sein. Falls der Anzeigewert eine Ressourcen-ID ist, kann als drittes Argument `source(value, container)` übergeben werden, das eine lesbare Bild-URL zurückliefert.
- Der vierte Parameter von `avatarField(upload, renderAvatar, source, min_size)` legt die minimale Kantenlänge des Zuschneids im Originalbild fest. Standardmäßig werden 256 Pixel bei 2-facher Anzeigegröße beibehalten. Bei Verwendung des Standard-Renderings lässt sich dies als `avatarField(upload, undefined, undefined, 320)` schreiben. Bei Fehlschlag der Bilddekodierung oder unzureichender Auflösung ist das Speichern nicht möglich.
- `changePassword(uid, current, next)` ändert das Passwort. Beim ersten Setzen ist `current` eine leere Zeichenkette. Die Oberfläche bestätigt das neue Passwort zweimal; der Server prüft das aktuelle und das neue Passwort.

## Mehrere E-Mails und Telefonnummern

Beide Kontakttypen teilen sich denselben Bedienablauf. Beim ersten Klick auf den Bleistift wird ein Eintrag direkt hinzugefügt. Bei vorhandenen Einträgen führt der Klick in die Verwaltungsverwaltung; über das Plus-Symbol unten lassen sich weitere Einträge hinzufügen. Jeder Eintrag ist editierbar. Über das Menü der übrigen Einträge kann ein Eintrag als primär markiert oder seine Löschung bestätigt werden. Um den primären Eintrag zu entfernen, muss zuerst ein anderer als primär festgelegt werden.

- `send(uid, value, signal)` sendet einen Bestätigungs-Code an die neue E-Mail-Adresse oder Telefonnummer und gibt die Wartezeit für eine erneute Sendung in Sekunden zurück. Bei Fehlschlag wird eine Ausnahme geworfen. Beim Abbrechen der Bearbeitung wird der Versand abgebrochen. Telefonnummern enthalten die internationale Vorwahl, z. B. `+8613900000000`.
- `save(uid, previous, value, code)` validiert und fügt einen Kontakt ein oder ersetzt ihn. Beim Hinzufügen ist `previous` eine leere Zeichenkette; der erste Eintrag wird automatisch zum primären. Bei Ersetzung bleibt der ursprüngliche Primärstatus erhalten.
- `primary(uid, value)` setzt den angegebenen Wert zum alleinigen primären Eintrag des jeweiligen Typs. Der bisherige primäre Eintrag bleibt als regulärer Eintrag erhalten.
- `remove(uid, value)` entfernt einen nicht primären Eintrag.

## Erweiterung

`settings.push(customField)` hängt eine benutzerdefinierte Komponente an. `customField(dom, uid, profile, onSaved, open)` erhält den Mount-Knoten, die Benutzer-ID, das aktuelle Profil, den Aktualisierungs-Callback und eine Funktion zum Öffnen von Unterseiten. Die Komponente kann [EditRow](https://webc.site/zh/ui/EditRow) kombinieren, nach erfolgreichem Speichern `onSaved?.()` aufrufen und eine Unmount-Funktion zurückgeben, die eigene Listener und Ressourcen freigibt.

Mit `open(view)` wird eine Unterseite aufgerufen. `view(body, setTitle, back)` montiert Inhalte in `body`, aktualisiert den Titel über `setTitle(text)` und gibt eine Unmount-Funktion zurück. Bei erfolgreichem Speichern oder Abbruch wird `back()` aufgerufen. Für mehrstufige Seiten kann `open(view, previous)` festlegen, wie die vorherige Seite wiederhergestellt wird; bei Auslassung kehrt man zur Einstellungsoberseite zurück.
