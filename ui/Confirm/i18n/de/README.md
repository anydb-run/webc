# Warte auf die Bestätigung des Benutzers, bevor die Aktion ausgeführt wird

Geeignet für Aktionen, die eine erneute Bestätigung erfordern, wie das Erneuern von Tokens oder das Löschen von Datensätzen. Ein Klick auf „Bestätigen" gibt `true` zurück; Abbrechen, Drücken von Esc, Klicken auf die Überlagerung oder den Schließknopf unten gibt `false` zurück. Nachdem das Pop-up geschlossen und der ursprüngliche Fokus wiederhergestellt ist, entscheidet die aufrufende Stelle, ob die Anfrage gestartet wird.

```js
if (await Confirm('Token erneuern?')) await refresh()
```

## Schaltflächen nach Aktion benennen

```js
const accepted = await Confirm(
  'Token löschen?',
  'Nach dem Löschen kann der Token nicht wiederhergestellt werden. Die zugehörigen Anwendungen verlieren ihre Zugriffsberechtigungen.',
  'Token löschen',
  'Beibehalten'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` gibt `Promise<boolean>` zurück. Der Titel ist Pflicht; die Erläuterung ist standardmäßig ausgeblendet, und die Schaltflächen zeigen standardmäßig „Bestätigen" und „Abbrechen" an.
- Alle Texte werden als reiner Text angezeigt. Beim Öffnen liegt der Fokus auf der Abbrechen-Schaltfläche. Mit Tab kann zwischen den Schaltflächen gewechselt werden; mit Enter oder Leertaste wird die aktuelle Aktion ausgeführt.
- Jeder Aufruf wartet unabhängig. Bei überlappenden Öffnungsvorgängen schließt Esc nur die oberste Instanz.

## Text aktualisieren und vorzeitig schließen

```js
const [result, init, close] = confirmOpen('Token löschen?')
init('Token löschen?', 'Nach dem Löschen kann der Token nicht wiederhergestellt werden.', 'Löschen', 'Beibehalten')
```

- Rufen Sie im `$i18n`-Callback der Seite `init(title, detail?, accept?, cancel?)` auf, um den Text an Ort und Stelle zu aktualisieren und den Fokus beizubehalten. Die Standard-Texte der Schaltflächen werden entsprechend der Sprache aktualisiert.
- Rufen Sie beim Entfernen der Seite `close()` auf, um nur diese Bestätigung abzubrechen; wiederholte Aufrufe haben keine Auswirkung. Der Rückgabewert von `await result` ist identisch mit dem von `await Confirm(...)`。
- Bei der benutzerdefinierten Gestaltung mit [Box](https://webc.site/zh/ui/Box) gibt `confirmMount(card, done)` `[init, unmount]` zurück. Ein Klick auf eine Schaltfläche ruft `done(true)` oder `done(false)` auf; das Schließen und Entfernen wird von der übergeordneten Ebene verwaltet.
