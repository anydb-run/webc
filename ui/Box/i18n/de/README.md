# Modales Pop-up-Fenster (unterstützt Überlagerung, Schließen-Schaltfläche und Schließen per Esc)

Das Popup wird zentriert angezeigt, der Karteninhalte sind frei anpassbar. Es lässt sich durch Klicken auf den runden Schließen-Button unter der Karte oder auf die Abdeckfläche schließen. Bei übereinander gestapelten Popups schließt `Esc` nur das oberste.

## Eingebettete Karte

Rufen Sie `boxCard(cls?)` auf, um eine Karte mit demselben Erscheinungsbild wie das Popup zu erstellen. Fügen Sie sie mit `$add(dom, card)` in die Seite ein; den Inhalt montiert der Aufrufende. Eingebettete Karten haben weder eine Abdeckfläche noch einen Schließen-Button und keine Tastaturüberwachung – sie eignen sich für Formularvorschauen.

## Gebundene Popups

- [Confirm](https://webc.site/zh/ui/Confirm) wartet mit `await Confirm(标题, 说明)` auf die Bestätigung durch den Benutzer.
- [BoxMd](https://webc.site/zh/ui/BoxMd) zeigt mit `await BoxMd(url)` ein Markdown-Dokument an.
- [Auth](https://webc.site/zh/ui/Auth) initialisiert das Kontomanagement, registriert bei Bedarf Anmeldeverfahren, und anschließend kann `await authOpen()` direkt aufgerufen werden.
- [Captcha](https://webc.site/zh/ui/Captcha) verwendet `const [, open] = init(load, submit)` und ruft anschließend `await open()` auf.
- [I18n](https://webc.site/zh/ui/I18n) und [Search](https://webc.site/zh/ui/Search) stellen jeweils `i18nOpen` bzw. `searchOpen` bereit; der Aufruf gibt eine manuelle Schließfunktion zurück.

## Auf Benutzereingabe warten

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Bestätigen'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)`: Der Aufruf von `done()` signalisiert Bestätigung und liefert `true`. Abdeckfläche, Schließen-Button, Esc oder ein Abbruchsignal liefern `false`. Beim Schließen wird zunächst der Inhalt abgebaut und der ursprüngliche Fokus wiederhergestellt, bevor das Warten beendet wird.

## Popups und Ergebnisse verwalten

- `boxDialog(render, cls, dom?)` gibt `[result, close]` zurück. `done(value)` aufrufen beendet den Vorgang und liefert das Geschäftsergebnis; bei `close()` ergibt `await result` den Wert `false`.
- `boxScope(dialog)` gibt `[open, dismiss]` zurück. `await open(...args)` wartet auf das Ergebnis. Beim Entladen der zugehörigen Seite schließt `dismiss()` nur die auf dieser Seite geöffneten Popups; bereits übermittelte Geschäftsoperationen werden weiterhin ausgeführt.

## Schließen selbst steuern

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Hinweisinhalt')
  $add(card, title)
  return () => {}
})
```

## Parameterbeschreibung

- Der Standard-Export `Box(render, dom?, cls?, onClose?, closable?)` gibt eine manuelle Schließfunktion `close()` zurück.
- `render(card, boxClose)`: Bindet den Inhalt des Pop-up-Fensters an und kann ein Bereinigungs-Closure zurückgeben
- `dom`: Zielcontainer zum Anbinden, standardmäßig wird `$root()` verwendet
- `cls`: Zusätzliche Klassen, die dem Wurzelknoten `.Box` hinzugefügt werden (z. B. `Wide` für ein breites Pop-up-Fenster)
- `onClose`: Benachrichtigungs-Callback nach dem Schließen des Pop-up-Fensters
- `closable`: Gibt an, ob das Schließen über die Abdunkelung, den Schließen-Button und die `Esc`-Taste erlaubt ist. Standardmäßig `true`
