# Automatisch angeordnetes Icon-Menü

Führen Sie `webc add DropGrid` aus. Ein runder Dreiecks-Button klappt das Icon-Panel auf, das sich für Werkzeugleisten und Login-Popups eignet. Die Anzahl der Zeilen und Spalten richtet sich nach der Breite des Containers, dem verfügbaren Platz im Viewport und dem längsten Label; die letzte Zeile wird zentriert. Bei unzureichender Höhe kann das Panel gescrollt werden.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Weitere Aktionen', ['Kopieren', 'Teilen'])
```

- `DropGrid(dom, item_li, cls?)` ordnet die Icons anhand der Breite von `dom` an. `cls` definiert das Aussehen des Auslöser-Buttons, standardmäßig `BtnC`.
- Jeder Eintrag hat die Form `[Callback, Icon-Klassenname]`; das Icon wird über `.CopyIcon > .Ico` festgelegt. `init(title, label_li)` aktualisiert synchron die Screenreader-Bezeichnung des Buttons sowie die Textoptionen; bereits geöffnete Panels werden neu gemessen.
- Mit den Pfeiltasten lässt sich zeilenübergreifend oder horizontal navigieren. Mit Enter wird die Aktion ausgeführt, mit Esc wird das Menü eingeklappt und der Fokus an den Button zurückgegeben. Die Komponente verwendet die Logik zur Positionierung und zum Schließen von [DropMenu](https://webc.site/zh/ui/DropMenu). Vor dem Entfernen ist `unmount()` aufzurufen.
- Falls einige Buttons direkt außerhalb angezeigt werden sollen, verwenden Sie [DropBar](https://webc.site/zh/ui/DropBar).
