# Stapelbare, leichte Nachrichtenleiste (unterstützt Normal- und Fehlerzustand)

Zeigt oben rechts auf dem Bildschirm stapelbare Nachrichtenleisten an, die manuell geschlossen oder automatisch ausgeblendet werden können. Kompatibel mit Web und Lynx.

## Nutzungsbeispiel

```js
import { toast, toastErr } from './Toast/_.js'

toast('Änderungen gespeichert', 3)
toastErr('Netzwerkanfrage fehlgeschlagen')
```

## Parameter und Exporte

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Zeigt eine Hinweisleiste an und gibt die `close()`-Funktion zum Schließen zurück; bei `timeout_s = 0` erfolgt kein automatisches Schließen
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Zeigt eine Hinweisleiste mit rotem Fehlerstil an
- Der Standardexport entspricht `toast`
