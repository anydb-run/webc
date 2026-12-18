# Stapelbare, leichte Nachrichtenleiste (unterstützt Normal- und Fehlerzustand)

In der oberen rechten Ecke des Bildschirms werden Nachrichtenleisten gestapelt angezeigt, die manuell geschlossen werden können oder automatisch verschwinden.

## Nutzungsbeispiel

```js
toast('Änderungen gespeichert', 3)
toastRender((body, close) => {
  body.textContent = 'Benutzerdefinierter Inhalt'
  close()
})
toastErr('Netzwerkanfrage fehlgeschlagen')
```

## Parameter und Exporte

- `toast(msg, timeout_s = 5, dom = null)`: Zeigt eine rein textbasierte Hinweisleiste an und gibt die `close()`-Funktion zum Schließen zurück. Bei `timeout_s = 0` erfolgt kein automatisches Schließen.
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` definiert den Inhalt benutzerdefiniert und gibt eine Bereinigungsfunktion zurück.
- `toastErr(msg, timeout_s = 5, dom = null)`: Nutzt die gemeinsame Basisimplementierung und zeigt eine textbasierte Hinweisleiste im roten Fehlerstil an.
- Der Standardexport entspricht `toast`
