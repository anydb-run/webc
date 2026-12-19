# Einzelzeilige Texte direkt an der Stelle bearbeiten

Geeignet für kurze Texte wie Benutzer- oder Spitznamen. Per Klick auf den Bleistift oder Doppelklick auf den aktuellen Wert wird die Anzeigeezeile durch ein Eingabefeld ersetzt, in dem der Originaltext markiert ist. Mit Eingabe oder Häkchen wird gespeichert, mit Esc oder Kreuz abgebrochen. Beim Verlassen des Fokus bleibt der Entwurf erhalten.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Benutzername', 'Dieser Benutzername ist bereits vergeben')
```

- `rename(value)` erhält den Text ohne führende und nachfolgende Leerzeichen. Bei erfolgreicher Speicherung wird `1` zurückgegeben, bei Ablehnung `0`; Netzwerkfehler werden direkt ausgelöst. Asynchrone Rückgaben werden unterstützt.
- Leere Inhalte können nicht übermittelt werden. Bleibt der Inhalt unverändert, wird das Feld direkt wieder ausgeblendet. Bei einem Speicherfehler bleibt die Eingabe erhalten; nach einer Änderung kann erneut versucht werden. Der optionale Callback `onSaved(value)` wird nur aufgerufen, wenn die Änderung tatsächlich erfolgreich übernommen wurde.
- Der letzte Parameter entspricht dem `autocomplete`-Attribut des nativen Eingabefelds und ist standardmäßig auf `off` gesetzt.
- `init(title, invalid?)` aktualisiert die Beschriftung und die Ablehnungsmeldung. Beim Wechsel der Sprache kann die Funktion erneut aufgerufen werden, dabei bleibt die aktuelle Eingabe unverändert.
- Externe Schaltflächen können `start()` aufrufen, um die Bearbeitung zu starten. Beim Verlassen der Seite wird `unmount()` aufgerufen.

Beim gemeinsamen Übermitteln mehrerer Eingabefelder kann mit `editForm` von [EditRow](https://webc.site/zh/ui/EditRow) ein Formular auf einer separaten Seite bereitgestellt werden.
