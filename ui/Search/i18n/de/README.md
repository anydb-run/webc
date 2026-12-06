# Globale Suchkomponente für das Befehlsfeld

Runder, durchscheinender Suchbutton mit aufklappbarem Filterpanel; unterstützt die Tastenkombinationen `/` und `Cmd+K`, die Auswahl per Pfeiltasten sowie eine adaptive Layoutanpassung für die Soft-Tastatur auf Mobilgeräten.

## Anwendungsbeispiel

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Komponente per Klick kopieren', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameter und Exporte

- Standardexport `Search(dom, listGet, pop_dom, onPick)`: Mountet den Suchbutton sowie die globale Tastenkombination und gibt `unmount()` zurück
- Benannter Export `searchOpen(pop_dom, listGet, onPick, onClose)`: Öffnet das Suchpanel direkt und gibt die Funktion zum Schließen zurück
- `listGet`: Unterstützt entweder ein Array oder eine synchrone/asynchrone Funktion, die eine Liste im Format `[name, brief, href?]` zurückgibt
