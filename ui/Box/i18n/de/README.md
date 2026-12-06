# Modales Pop-up-Fenster (unterstützt Überlagerung, Schließen-Schaltfläche und Schließen per Esc)

Zentriertes Frosted-Glas-Modalfenster, das benutzerdefinierte Karteninhalte sowie das Schließen per Klick auf die Abdunkelung und über die `Esc`-Taste unterstützt.

## Anwendungsbeispiel

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Hinweisinhalt')
  $add(card, title)
  return () => {}
})
```

## Parameterbeschreibung

- `render(card, boxClose)`: Bindet den Inhalt des Pop-up-Fensters an und kann ein Bereinigungs-Closure zurückgeben
- `dom`: Zielcontainer zum Anbinden, standardmäßig wird `$root()` verwendet
- `cls`: Zusätzliche Klassen, die dem Wurzelknoten `.Box` hinzugefügt werden (z. B. `Wide` für ein breites Pop-up-Fenster)
- `onClose`: Benachrichtigungs-Callback nach dem Schließen des Pop-up-Fensters
- `closable`: Gibt an, ob das Schließen über die Abdunkelung, den Schließen-Button und die `Esc`-Taste erlaubt ist. Standardmäßig `true`
