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

// Methode 2: Aktives Pushen der aktuellen Liste über $i18n (gilt sofort, solange das Panel geöffnet ist)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameter und Exporte

- Standardexport `Search(dom, source, pop_dom, onPick)`: Montiert die Suchtaste und globale Tastenkürzel, gibt `[setList, unmount]` zurück
- Benannter Export `searchOpen(pop_dom, source, onPick, onClose)`: Blendet die Suchmaske direkt ein und gibt eine Schließfunktion zurück
- `source`: Unterstützt ein `[name, brief, href?]`-Listenarray oder eine dynamische Lade-Funktion `(lang) => list | Promise<list>`
