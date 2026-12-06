# Modálne vyskakovacie okno (podpora prekrytia, tlačidla na zatvorenie a zatvorenia klávesom Esc)

Centrovaná modálna vrstva s efektom matného skla, ktorá podporuje vlastný obsah karty, zatvorenie kliknutím na maskovanie aj klávesovou skratkou `Esc`.

## Príklad použitia

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Upozornenie')
  $add(card, title)
  return () => {}
})
```

## Popis parametrov

- render(card, boxClose): Pripojí obsah vyskakovacieho okna a môže vrátiť uzatváraciu funkciu na čistenie
- dom: Cieľový kontajner, do ktorého sa obsah pripojí; predvolene sa používa `$root()`
- `cls`: doplnkové triedové meno pridané k koreňovému uzlu `.Box` (napr. `Wide` pre široké vyskakovacie okno)
- `onClose`：Návratová výzva na oznámenie po zatvorení vyskakovacieho okna
- `closable`: Určuje, či je povolené zatvorenie kliknutím na maskovanie, tlačidlom zatvorenia aj klávesom `Esc`. Predvolená hodnota je `true`
