# Dropdown-Aktionsmenü

Klicken Sie auf die Dreiecksschaltfläche, um die Aktionen anzuzeigen. Das Menü erscheint im oberen Ebenenbereich des Browsers und kann in einem Pop-up oder einer scrollbaren Liste platziert werden. Es wird automatisch ausgeblendet, wenn Sie außerhalb des Menüs klicken oder in der Liste scrollen.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Weitere Aktionen', ['Umbenennen', 'Kopie erstellen'])
```

- `DropMenu` eignet sich für textbasierte Aktionen. Bei einzelnen Menüpunkten werden Icon und Text zentriert angezeigt. Bei Menüs mit mehreren Punkten richtet sich die Breite nach der längsten Zeile, wobei der Text linksbündig ausgerichtet ist.
- Jeder Menüpunkt ist als `[Callback, Icon-Stilklassenname?]` definiert. Wird ein Klassenname übergeben, kann das Icon mit `.Klassenname > .Ico` festgelegt werden.
- Der dritte Parameter ist der Stilklassenname der Auslöser-Schaltfläche. Standardmäßig verwendet `DropMenu` `BtnIco`.
- Rufen Sie in einem `$i18n`-Callback `init(Menüname, Liste der Menüpunkttexte)` auf, um die Sprache zu wechseln. Schaltfläche und Menü teilen denselben Barrierefreiheitsnamen; beim Drüberfahren wird kein Tooltip angezeigt.
- Mit den Pfeiltasten nach oben/unten öffnen Sie das Menü oder verschieben den Fokus, mit Enter führen Sie eine Aktion aus, mit Esc blenden Sie das Menü aus und kehren zur Auslöser-Schaltfläche zurück.
- Rufen Sie `unmount()` auf, um die Komponente und die Event-Listener zu entfernen.

## Wichtige Hinweise zur Integration

Stellen Sie zunächst für jeden Menüpunkt einen Klick-Callback bereit, und rufen Sie anschließend `init(trigger, label_li)` auf, um die Namen der Schaltfläche und der Menüpunkte in derselben Reihenfolge festzulegen. Beim bloßen Sprachwechsel müssen nur die Beschriftungen neu gesetzt werden. Rufen Sie zum Deinstallieren `unmount()` auf.

## Parameter und Exporte

- Der Standard-Export ist `DropMenu(dom, item_li, cls = 'BtnIco')`, das `[init, unmount]` zurückgibt. Jeder Menüpunkt ist als `[pick, iconClass?]` definiert; `cls` ist der Stilklassenname der Auslöser-Schaltfläche.
- Benannter Export: `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` gibt `[init, buttons, unmount]` zurück. `panel_cls` ergänzt eine Klasse für das Bedienfeld, `fit(menu, width, height)` passt das Layout der schwebenden Ebene an, und `nextRow(buttons, index, delta)` verarbeitet die Navigation mit Pfeiltasten in mehrzeiligen Gittern.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` akzeptiert einen bereits erstellten Menüpunkt-Knoten und gibt `[init, unmount]` zurück. Nach der Auswahl wird das Menü zunächst ausgeblendet, anschließend wird `onPick(index)` aufgerufen, wobei der native Link-Sprung erhalten bleibt. Externe Menüpunkte können direkt mit [LinkMenu](https://webc.site/zh/ui/LinkMenu) verwendet werden.

Für das Icon-Bedienfeld wird [DropGrid](https://webc.site/zh/ui/DropGrid) verwendet, für die automatische Zusammenfassung von Schaltflächen [DropBar](https://webc.site/zh/ui/DropBar) und zur Kennzeichnung des aktuell ausgewählten Elements [DropChoice](https://webc.site/zh/ui/DropChoice).
