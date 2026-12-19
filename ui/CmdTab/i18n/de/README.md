# Panel für das Umschalten mehrerer Befehlsquellen

Ein Panel zur Anzeige zusammengesetzter Befehle, das `Tab`, `Select`, `Code` und `store` kombiniert. Es unterstützt eingebettete Dropdown-Optionen in den Tab-Titeln, eine Echtzeit-Synchronisation der Befehlsausgabe sowie die persistente Speicherung lokaler Einstellungen.

## Wichtige Punkte zur Anbindung

Jeder Tab muss `renderCmd(value)` bereitstellen, das den Befehlsstring zur aktuellen Option zurückgibt. Wenn keine Dropdown-Optionen vorhanden sind, wird eine leere Liste übergeben. Tabs und Dropdown-Felder verwenden jeweils eigene Speicher-Schlüssel. Nach Änderungen externer Parameter wird `refresh()` aufgerufen, um den Befehl neu zu berechnen; beim Entfernen wird `unmount()` aufgerufen.

## Anwendungsbeispiel

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parameter und Rückgabewerte

- `dom`: Das zu mountende Host-Element
- `tab_li`: Tuple-Liste der Registerkarten `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, wobei `opt_li` eine Tuple-Liste von `[[value, label, meta?], ...]` ist
- `active_val`: Standardwert des aktivierten Tabs
- `store_key`: Optionaler Schlüsselname zur persistenten Speicherung der Tab-Auswahl
- Gibt `[setLabels, refresh, unmount]` zurück: zum dynamischen Aktualisieren der Tab-Titel, zum Erzwingen der Aktualisierung des Befehlsinhalts und zur Bereinigung beim Entfernen
