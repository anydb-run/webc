# Plynulé matované skleněné karty a seznamy

Poloprůhledné skleněné odkazové a akční karty a adaptivní mřížkové seznamy; po najetí se vpravo objeví tenká šipka a podpora zvýraznění aktivního stavu.

## Příklady použití

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Jedním kliknutím zkopírujte komponentu', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametry a exporty

- Výchozí export `Card(dom, item_li, onPick)`: namontuje mřížku karet, kde každá položka má tvar `[name, brief, href?]`, a vrátí `[setList, setActive, unmount]`
- Namenoovaný export `cardOne(dom, name, brief, href, onTap)`: namontuje jednu kartu a vrátí `unmount()`
