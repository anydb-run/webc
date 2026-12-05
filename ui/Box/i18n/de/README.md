# Modales Pop-up-Fenster (unterstützt Überlagerung, Schließen-Schaltfläche und Schließen per Esc)

Zur zentrierte Einblendung einer semitransparenten Modalebene, mit Unterstützung für benutzerdefinierte Karteninhalte und einen Schließ-Callback.

## Anwendungsbeispiel

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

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
- `closable`: Gibt an, ob das Schließen über die Überlagerung, die Schaltfläche oben rechts und `Esc` erlaubt ist, standardmäßig `true`
