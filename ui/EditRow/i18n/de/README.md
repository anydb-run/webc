# Auf der ursprünglichen Zeile bearbeiten und speichern

Links werden der Feldname und der aktuelle Wert angezeigt; bei leeren Werten wird nur der Feldname angezeigt. Klicken Sie auf den Bleistift, um das Formular zu erweitern, drücken Sie die Eingabetaste zum Speichern oder Esc zum Abbrechen. Die Feldvalidierung wird von [Input](https://webc.site/zh/ui/Input) übernommen. Bei abgelehnten Absendungen oder Anfragefehlern wird eine Meldung oberhalb der Aktionsschaltflächen angezeigt, wobei der Entwurf für einen erneuten Versuch beibehalten wird.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Stadt')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Aktuelle Stadt', 'Bitte geben Sie den Stadtnamen ein')
```

- `EditRow(dom, value, editor, onSaved?, render?)` nimmt den aktuellen String und den Editor entgegen. Standardmäßig wird der Inhalt als Text angezeigt; alternativ können über `render(dom, value)` auch Avatare oder andere Inhalte dargestellt werden. Die Funktion gibt optional eine Bereinigungsfunktion zurück.
- `editor(form, value)` gibt `[erstes Eingabefeld, submit, unmount]` zurück. Beim Absenden wird `submit()` aufgerufen: Erfolgreich wird ein neuer Anzeigestring zurückgegeben, bei Ablehnung `null`, bei Fehlern wird direkt eine Ausnahme ausgelöst. Asynchrone Absendungen werden unterstützt; bei Fehlern bleiben die Eingaben erhalten.
- `init(title, invalid?, action?)` aktualisiert den Feldnamen, die Ablehnungsmeldung und die Icon-Hinweise, wobei der gerade bearbeitete Inhalt erhalten bleibt. Externe Schaltflächen können ebenfalls `start(button)` aufrufen, um die Bearbeitung zu starten.
- Nach erfolgreichem Abschluss wird `onSaved(value)` aufgerufen. Durch Aufruf von `unmount()` werden das Formular und der Anzeigebereich bereinigt; bereits abgeschickte und gespeicherte Änderungen werden weiterhin an die aufrufende Stelle gemeldet.

## Anzeigezeile und Formular separat verwenden

- `editLine(dom, onEdit, pos?)` gibt die Anzeigezeile zurück. Mit `init(title, value, action)` lassen sich die Texte aktualisieren. Links kann über `leading` ein Avatar angehängt werden, `current` zeigt den aktuellen Wert an. Der Bleistift verwendet [Pop](https://webc.site/zh/ui/Pop), um Aktionshinweise anzuzeigen; standardmäßig erscheint diese links. Ein Klick auf den Bleistift ruft `onEdit` auf, beim Verlassen der Seite wird `unmount()` aufgerufen.
- `editForm(dom, editor, value, onSaved, onCancel)` bindet das Formular in den angegebenen Container ein und gibt `[init, unmount]` zurück. Mit `init(invalid)` lässt sich die Ablehnungsmeldung festlegen. Der Editor kann als dritter Parameter die Speichern-Schaltfläche entgegennehmen; vor Fertigstellung des Inhalts kann diese mit `disabled` deaktiviert werden.
- Für die Änderung nur einer kurzen Textzeile kann direkt [InlineEdit](https://webc.site/zh/ui/InlineEdit) verwendet werden.
