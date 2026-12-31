# Plynulé matované skleněné karty a seznamy

Poloprůhledné skleněné odkazové a akční karty a adaptivní mřížkové seznamy; po najetí se vpravo objeví tenká šipka a podpora zvýraznění aktivního stavu.

## Klíčové body integrace

Při volání `Card(dom)` se komponenta připojí. Pokud `init(item_li, index?)` zobrazí běžný odkaz, o přesměrování se stará prohlížeč. Po předání `onPick(item, index)` se při kliknutí nejprve přepne vybraná položka a poté se původní položka spolu s indexem předají zpětnému volání, které zajistí navigaci. Zvýraznění lze odstranit pomocí `setActive(-1)`; před opuštěním stránky zavolejte `unmount()`.

## Příklady použití

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponenta pro kopírování jedním kliknutím', '/Copy']], 0)
```

## Parametry a exporty

- `Card(dom, onPick?)` vrací `[init, setActive, unmount]`. Každá položka má tvar `[name, brief, href?]`. Pokud se u `init` vynechá index, zachová se dosud platná pozice výběru.
- Namenoovaný export `cardOne(dom, name, brief, href, onTap)`: namontuje jednu kartu a vrátí `unmount()`
- `.Card > .Name` používá horizontální flex rozvržení s možností přelomu řádků, což umožňuje umístit stavové štítky vedle nadpisu
- `.Card.Draft`: varianta pro rozepsaný stav, tenký přerušovaný jantarový rámeček a bledý teplý skleněný podklad, slouží k rozlišení nezveřejněných položek v režimu vývoje
