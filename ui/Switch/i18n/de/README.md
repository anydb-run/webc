# Eine Einstellung umschalten

Klicken Sie auf den Text oder den Schalter oder drücken Sie nach dem Fokussieren die Leertaste zum Umschalten. Der Schalter verwendet ein natives Kontrollkästchen und unterstützt Formularübermittlung, Zurücksetzen sowie Tastaturbedienung.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Vorhandenes Profilbild')
```

- `Switch(dom, checked, onChange)` ist standardmäßig deaktiviert. Beim Umschalten durch den Benutzer wird die optionale Funktion `onChange(checked)` mit einem booleschen Wert aufgerufen.
- `init(text)` legt das sichtbare Label und den Namen für Screenreader fest. Beim Wechsel der Sprache kann die Funktion erneut aufgerufen werden, wobei der Schalterzustand erhalten bleibt.
- Lesen oder setzen Sie den Zustand mit `input.checked`. Eine Zuweisung im Code löst keinen Callback aus. Durch Setzen von `input.disabled = true` kann der Schalter vorübergehend deaktiviert werden.
- Rufen Sie `unmount()` auf, um das Knotenelement und die Event-Listener zu entfernen.
