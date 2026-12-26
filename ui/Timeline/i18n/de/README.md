# Zeitleisten-Navigation mit jahresbasiert gruppierten Datums-Karten

Eine jahresweise gruppierte Datums-Kartenliste für Blogartikel-Listen und Versions-Changelogs; auf dem Desktop erscheint sie als fixierte Seitenleiste, auf schmalen Bildschirmen (`<= 860px`) wird sie zu einer normalen Liste mit Seitenbreite. Unterstützt CSR-Rendering und statische Hydratisierung mit SSG.

## Wichtige Punkte zur Anbindung

Die Zeitleiste verwendet eine gruppierte Liste als Datenquelle. Nach der Übergabe von `onPick(href, name)` übernimmt die Anwendung die Weiterleitung. `init(title, group_li)` aktualisiert synchron den Titel, die Jahresgruppen und die Gesamtanzahl. `setActive(indexOrHref)` aktualisiert ausschließlich den aktuellen Eintrag. Statische Seiten müssen lediglich `timelineHydrate(root)` aufrufen, um die Tag-Filterung zu übernehmen.

## Verwendungsbeispiel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Engine-Release', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progressives Hydratisieren des statischen DOM (Einblenden des Tags-Dropdown-Filters beim Mounten)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameter und Exporte

- `Timeline(dom, onPick = null, extraRender = null)` gibt `[init, setActive, unmount]` zurück.
- `init(title, group_li)` aktualisiert Titel, Gruppen und Anzahl. Jede Gruppe hat die Form `[Jahr, Artikel-Liste]`, jeder Artikel `[Titel, Datum, Link, Ausgewählt?, ISO-Datum]`. Der Link ist standardmäßig eine leere Zeichenkette, die Auswahl standardmäßig `false`; wird das ISO-Datum weggelassen, wird der angezeigte Datumstext verwendet.
- `setActive(indexOrHref)` aktualisiert den aktuellen Eintrag anhand des nullbasierten Index oder der Link-Adresse. Wird `onPick(href, name)` übergeben, verhindert ein Klick auf eine Karte die native Weiterleitung und ruft den Callback auf; nach Rückkehr des Callbacks entscheidet die Anwendung über die Navigation.
- `extraRender(act)` empfängt beim ersten Mounten den Knoten des Aktionsbereichs, kann Schaltflächen oder Komponenten anhängen und gibt eine Bereinigungsfunktion zurück.
- Benannter Export `timelineHydrate(root)`: Hydratisiert die direkt von SSR ausgegebene `.TagFilter`-Auswahlliste zu `ui/TagFilter`, blendet anhand des Kartenattributs `data-tag` nicht passende Karten sowie leere Jahre aus und gibt eine Deinitialisierungsfunktion zurück.
