# Modální vyskakovací okno (podporuje překryv, tlačítko pro zavření a zavření klávesou Esc)

Centrována modální vrstva s efektem matného skla, která podporuje vlastní obsah karet, kliknutí přes masku a zavření klávesou `Esc`.

## Příklad použití

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Upozornění')
  $add(card, title)
  return () => {}
})
```

## Popis parametrů

- render(card, boxClose): připojí obsah vyskakovacího okna a vrátí uzavírku pro vyčištění
- `dom`：Cíl připojení, výchozím způsobem se používá `$root()`
- `cls`: dodatečná třída přidaná k kořenovému uzlu `.Box` (např. `Wide` pro široké vyskakovací okno)
- Návratová funkce pro oznámení po zavření vyskakovacího okna
- `closable`: Určuje, zda je možné zavření kliknutím na masku, tlačítkem pro zavření nebo klávesou `Esc`. Výchozí hodnota: `true`
