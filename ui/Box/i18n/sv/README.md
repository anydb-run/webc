# Modal popup (stöd för overlay, stängningsknapp och stängning med Esc)

Centrerat modallager i frostglass, stöder anpassat kortinnehåll, stängning via klick på overlay samt `Esc`-tangenten.

## Användningsexempel

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vägledande innehåll')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivning

- render(card, boxClose)：Monterar popup-innehållet och kan returnera en städningsfunktion
- dom：Målcontainern för montering, använder som standard `$root()`
- cls：Extra klassnamn som läggs till rotnodens `.Box` (t.ex. `Wide` för en bred popup)
- onClose：Callback som anropas när popupen stängs
- `closable`: Bestämmer om klick på overlay, stängningsknapp och `Esc`-tangenten ska stänga. Standard: `true`
