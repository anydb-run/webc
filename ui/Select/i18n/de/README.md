# Leichter nativer Dropdown-Selektor

Ein leichtes Dropdown-Steuerelement, das einen transparenten nativen `select`-Befehl mit einem neutralen, glasartigen Label überlagert und sowohl auf dem Desktop als auch auf Mobilgeräten das native Pop-up-Erlebnis beibehält.

## Anwendungsbeispiel

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameter und Rückgabewerte

- `dom`: Der zu befestigende Host-Node
- `opt_li`: Die Optionsliste, unterstützt ein String-Array oder ein zweidimensionales Array aus `[value, label]`
- `val`: Der standardmäßig ausgewählte Wert
- `onChange(val)`: Der Callback bei einer Änderung der Option
- Gibt `[setVal, getVal, unmount]` zurück: Funktionen zum Setzen, Abrufen und zum Unmount-Bereinigen
