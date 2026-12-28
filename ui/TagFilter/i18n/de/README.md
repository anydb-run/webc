# Dropdown-Auswahlfeld zum Filtern von Karten nach Tags

Hydratisiere das serverseitig gerenderte `.TagFilter`-Dropdown (DOM-Struktur von `ui/Select`) zu einem interaktiven `Select`. Nach der Tag-Auswahl werden nicht passende `.TlCard`-Elemente innerhalb des Scopes sowie `.TlYear`-Elemente ohne sichtbare Karten ausgeblendet.

## Wichtige Punkte zur Anbindung

Übergeben Sie an `tagFilter(scope)` den Wurzelknoten, der sowohl das Filterfeld als auch die Zeitlinienkarten enthält. Die Filterung wirkt sich nur auf diesen Container aus. Binden Sie die Hauptspalte und die Schublade jeweils einmal an und rufen Sie beim Zerstören die jeweiligen Bereinigungsfunktionen auf. Optional kann über den zweiten Parameter der initial ausgewählte Tag-Wert festgelegt werden; bei Weglassen werden alle ausgewählt.

## Anwendungsbeispiel

```js
// Der serverseitig gerenderte oder geklonte Scope enthält .TagFilter und .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konventionen

- Optionsknoten `.Opt[data-val]`, leeres `data-val` steht für „alle"; `.OptTxt` ist der Tag-Name, optional `.OptMeta` für die Beitragsanzahl
- Karten `.TlCard[data-tag]` nutzen leerbuchstabengetrennte Tag-Slugs
- Gibt eine Deinitialisierungsfunktion zurück; bei geklontem Drawer-Inhalt kann sie erneut aufgerufen werden – jede Instanz filtert unabhängig
