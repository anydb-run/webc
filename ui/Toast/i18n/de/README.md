# Stapelbare, leichte Nachrichtenleiste (unterstützt Normal- und Fehlerzustand)

In der oberen rechten Ecke des Bildschirms werden Nachrichtenleisten gestapelt angezeigt, die manuell geschlossen werden können oder automatisch verschwinden.

## Nutzungsbeispiel

```js
toast('Änderungen gespeichert', 3)
toastErr('Netzwerkanfrage fehlgeschlagen')
```

## Parameter und Exporte

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Zeigt eine Hinweisleiste an und gibt die `close()`-Funktion zum Schließen zurück; bei `timeout_s = 0` erfolgt kein automatisches Schließen
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Zeigt eine Hinweisleiste mit rotem Fehlerstil an
- Der Standardexport entspricht `toast`
