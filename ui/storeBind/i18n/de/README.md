# Bidirektionale Bindung von localStorage und Seitenstatus

Im Browser werden Tastennamen an Zeichenketten gebunden. Dabei werden [store](https://webc.site/zh/ui/store) zum Lesen und Schreiben von localStorage, [rx](https://webc.site/zh/ui/rx) zur Synchronisierung von Instanzen auf derselben Seite sowie [dom](https://webc.site/zh/ui/dom) zum gemeinsamen Abhören von storage-Änderungen über mehrere Tabs hinweg wiederverwendet.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` nimmt einen nicht leeren Schlüsselnamen und eine Aktualisierungsfunktion entgegen. Bei der ersten Bindung wird `apply(value)` sofort aufgerufen. Falls kein Eintrag vorhanden ist oder der Speicher nicht verfügbar ist, wird eine leere Zeichenkette übergeben.
- `save(value)` schreibt die Zeichenkette und benachrichtigt andere Bindungen mit demselben Namen, ohne die Änderung an den Auslöser zurückzuschreiben. Bei identischen Werten erfolgt keine Benachrichtigung. Bei Änderungen oder Löschungen über mehrere Tabs hinweg wird der betreffende Schlüssel erneut gelesen.
- Für verschiedene Felder sollten unterschiedliche Schlüsselnamen verwendet werden. Auch wenn der Speicher nicht verfügbar ist, können bereits auf der aktuellen Seite gemountete Instanzen weiterhin synchronisiert werden.
- `unbind()` löst die Bindung und deaktiviert die zurückgegebene Schreibfunktion. Der Aufruf kann beliebig oft wiederholt werden.
