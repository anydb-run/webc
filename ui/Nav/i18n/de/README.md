# Transparente, schwebende Sticky-Navigation

Transparente, rahmenlose Navigationsleiste mit Slots auf beiden Seiten, die sich beim Herunterscrollen des Containers automatisch einklappen und beim Hochscrollen wieder einblendet.

## Anwendungsbeispiel

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameter und Rückgabewerte

- `dom`: Zu befestigender Host-Knoten
- `scroll_view`: Optionaler Container für die Scroll-Überwachung; nach Übertragung werden das automatische Einklappen beim Herunterscrollen und Einblenden beim Hochscrollen aktiviert
- Gibt `[left, right, unmount]` zurück: Container für die linken und rechten Slots sowie die Aufräumfunktion beim Entfernen
