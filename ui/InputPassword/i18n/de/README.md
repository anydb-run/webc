# Eingabefeld, bei dem das Passwort angezeigt werden kann

Führen Sie `webc add InputPassword` aus. Die Komponente verwendet die schwebenden Beschriftungen und das native Eingabefeld von [Input](https://webc.site/zh/ui/Input). Klicken Sie auf das Augen-Symbol rechts, um die Anzeige ein- und auszublenden, wobei der Eingabewert und die Cursorposition erhalten bleiben.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Neues Passwort', 'Bitte neues Passwort eingeben')
```

- `InputPassword(dom, value?, cls?)` blendet das Passwort standardmäßig aus, der Anfangswert ist leer. `cls` unterstützt [Input-Stile](https://webc.site/zh/ui/Input) wie `Sm` und `Err`.
- Beim Anmelden wird standardmäßig `current-password` verwendet. Bei der Registrierung oder beim Zurücksetzen des Passworts `input.autocomplete` auf `new-password` setzen.
- `init(label, hint?)` aktualisiert Beschriftung und Fokus-Hinweis in einem Schritt; wird der Hinweis weggelassen, wird der alte Hinweis gelöscht. Kann in einem `$i18n`-Callback aufgerufen werden. Der Screenreader-Text des Anzeigesymbols wird von der Komponente automatisch aktualisiert.
- Bei `input.disabled = true` wird das Anzeigesymbol ausgeblendet. Mit `unmount()` wird das Passwort gelöscht, Knoten und Event-Listener entfernt.
