# Globale Suchkomponente für das Befehlsfeld

Runder Suchbutton mit Milchglas-Effekt in Kombination mit einem aufklappbaren Filterpanel, der Tastenkombinationen wie `/` und `Cmd+K` unterstützt, die Datenquelle für Suchanfragen bei einem Sprachwechsel automatisch ohne Neuladen aktualisiert sowie die Auswahl per Pfeiltasten nach oben/unten und ein an die mobile Soft-Tastatur angepasstes Layout bereitstellt.

## Anwendungsbeispiel

```js
// Methode 1: Übergabe von (lang) => Listen-Loader, bei Sprachwechsel werden die Daten automatisch ohne Neuladen aktualisiert
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Methode 2: $i18n zur aktiven Übermittlung der neuesten Ladefunktion verwenden (gilt sofort, solange das Panel geöffnet ist)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parameter und Exporte

- Standardexport von `Search(dom, source, pop_dom, onPick)`: Mountet den Suchbutton und globale Shortcuts, gibt `[setList, unmount]` zurück; `setList(nextSource)` akzeptiert ebenfalls eine Ladefunktion
- Benannter Export von `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: Öffnet das Suchpanel direkt und gibt eine Schließfunktion zurück
- `source(lang)`: Ladefunktion, die eine Liste im Format `[name, brief, href?]` oder ein Promise zurückgibt; wird beim Sprachwechsel automatisch erneut aufgerufen
