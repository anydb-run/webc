# Adaptive Icon-Schaltflächenleiste

Führen Sie `webc add DropBar` aus. Die Schaltflächenleiste zeigt eine Reihe runder Icons in der angegebenen Reihenfolge an. Bei ungenügendem Platz erscheint an letzter Position eine Dreiecksschaltfläche, die beim Klick das [DropGrid](https://webc.site/zh/ui/DropGrid) aufklappt. Wächst der Container, kehren weitere Schaltflächen in die Zeile zurück.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Weitere Anmeldeoptionen', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` übernimmt einen Container, eine Liste von `[Callback, Icon-Klassennamen]` sowie eine optionale Stilklasse für die Schaltflächenleiste. Icon-Styles wie `.Google > .Ico` wirken sowohl auf Inline-Icons als auch auf die im Panel.
- `init(title, label_li, aria_li?)` setzt den Screenreader-Namen der Ausklapp-Schaltfläche, den Panel-Text und optional den Screenreader-Text für Inline-Schaltflächen. Wird der dritte Parameter weggelassen, wird der Panel-Text übernommen.
- `unmount()` löst die Größenbeobachtung, schließt das Pop-up und entfernt die Schaltflächen.
