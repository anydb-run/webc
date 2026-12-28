# Tab-Leiste mit kurzer Unterstreichung

Führen Sie `webc add TabLine` aus. Geeignet zum Wechseln zwischen mehreren Ansichten in demselben Bereich, z. B. „Zuletzt gelesen" und „Meine Favoriten". Das aktive Tab wird durch dunkle Schrift und eine kurze Unterstreichung hervorgehoben. Wenn ein eigener Inhaltsbereich oder das Speichern der Auswahl benötigt wird, kann [Tab](https://webc.site/zh/ui/Tab) verwendet werden.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Leseverlauf', ['Zuletzt gelesen', 'Meine Favoriten'])
```

- `TabLine(dom, value_li, active_val, onChange)` bindet die Tabs in der angegebenen Reihenfolge ein; die Werte können Zahlen oder Zeichenketten sein. Die Seite rendert den initialen Inhalt selbst.
- `init(title, label_li)` setzt den Barrierefreiheitstnamen und die Beschriftungen aller Tabs in einem Aufruf. Beim Umschalten der Sprache erneut aufrufen, um die ausgewählte Option und den Fokus zu erhalten.
- Tabs können durch Klick oder mit den Pfeiltasten links/rechts gewechselt werden; `Home` und `End` springen zum ersten bzw. letzten Tab. Bei Änderung des ausgewählten Werts wird `onChange(value, keyboard)` aufgerufen; ein Rückgabewert ist nicht erforderlich. `keyboard` gibt an, ob der Wechsel über Pfeiltasten oder Home/End-Taste erfolgte – praktisch, um den Fokus nach einem Formular-Neuaufbau wiederherzustellen.
- `setVal('saved')` wechselt aktiv, `setVal('saved', false)` synchronisiert nur den Auswahlzustand. Beim Verlassen der Seite `unmount()` aufrufen.

[Auth](https://webc.site/zh/ui/Auth) kombiniert diese Komponente mit [DropChoice](https://webc.site/zh/ui/DropChoice). Handynummer-Passwort- und SMS-Login teilen sich ein Tab; das Dropdown-Menü markiert die aktuelle Methode.
