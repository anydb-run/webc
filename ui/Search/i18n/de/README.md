# Globale Suchkomponente für das Befehlsfeld

Runder Suchbutton mit Milchglas-Effekt in Kombination mit einem aufklappbaren Filterpanel, der Tastenkombinationen wie `/` und `Cmd+K` unterstützt, die Datenquelle für Suchanfragen bei einem Sprachwechsel automatisch ohne Neuladen aktualisiert sowie die Auswahl per Pfeiltasten nach oben/unten und ein an die mobile Soft-Tastatur angepasstes Layout bereitstellt.

## Wichtige Hinweise zur Integration

Öffnen Sie das Panel, um direkt einzugeben. Die Komponente lädt das Suchlistenmodul und die Daten gleichzeitig; während des Ladens wird `Load` angezeigt. Bei einem Fehler kann erneut versucht werden. Beim Auswählen eines Ergebnisses erhält `onPick(item)` den vollständigen Eintrag – die App entscheidet über die Navigation. Soll das Panel nur einmal geöffnet werden, `searchOpen` aufrufen und die zurückgegebene Schließen-Funktion speichern.

## Anwendungsbeispiel

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Stammen die Daten aus dem Wörterbuch der Komponente, kann die Initialisierung direkt in der Wörterbuch-Callback erfolgen. Bei einer Sprachänderung `init` erneut aufrufen – das geöffnete Panel aktualisiert die Ergebnisse mit der neuen Liste und behält den Suchbegriff bei.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Beim Schließen der Seite zuerst `un_i18n()` aufrufen, um externe Abonnements aufzulösen, dann `unmount()` aufrufen, um das Panel zu schließen und die Tastenkürzel freizugeben.

## Parameter und Exporte

- `Search(dom, pop_dom, onPick?)` aufrufen, um die Suchschaltfläche und die Tastenkürzel zu mounten. Die Funktion gibt `[init, unmount]` zurück. Mit `init(sourceGet)` kann die Lade-Funktion gesetzt oder ausgetauscht werden.
- Namentlicher Export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: Öffnet das Suchpanel direkt und gibt die Schließen-Funktion zurück
- `sourceGet(lang, signal)` nimmt einen Sprachcode und ein optionales Abbruchsignal entgegen und gibt ein Array von Einträgen oder eine darauf lösende Promise zurück. Jeder Eintrag hat die Form `[name, brief, href?]` – Name, Kurzbeschreibung und optionaler Link. Bei keinem Ergebnis wird `[]` zurückgegeben. Bei einem Sprachwechsel, einem Datenquellenwechsel oder dem Schließen des Panels wird das alte Signal abgebrochen; verspätete Ergebnisse überdecken die neue Liste nicht.
- `onPick(item)` erhält den vollständigen, ausgewählten Eintrag; ein Rückgabewert ist nicht erforderlich. Die Komponente schließt das Panel unmittelbar nach dem Aufruf.
