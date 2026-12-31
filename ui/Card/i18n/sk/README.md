# Plynulé matované sklenené karty a zoznamy

Priesvitné karty so skleneným efektom pre odkazy/akcie a adaptívne mriežkové zoznamy; pri najazdení sa vpravo zobrazí tenká šípka a podporuje sa zvýraznenie aktívneho stavu.

## Kľúčové body integrácie

Zavolajte `Card(dom)` na pripevnenie, potom `init(item_li, index?)` na zobrazenie bežného odkazu — prechod zabezpečí prehliadač. Ak odovzdáte `onPick(item, index)`, kliknutie najprv prepnú zvýraznenie a následne odovzdá pôvodnú položku aj index spätnému volaniu; navigáciu potom spracuje aplikácia. Zvýraznenie odstráňte pomocou `setActive(-1)` a pred opustením stránky zavolajte `unmount()`.

## Príklad použitia

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponent na kopírovanie jedným kliknutím', '/Copy']], 0)
```

## Parametre a exporty

- `Card(dom, onPick?)` vráti `[init, setActive, unmount]`. Každá položka má tvar `[name, brief, href?]`. Ak sa pri `init` vynechá index, zostáva zachovaná aktuálne platná vybraná pozícia.
- Názvový export `cardOne(dom, name, brief, href, onTap)`: namontuje jednu kartu a vracia `unmount()`
- `.Card > .Name` používa horizontálny flexový rozklad s povoleným prelímaním riadkov, čo uľahčuje zaradenie štítkov stavu vedľa seba pri titule
- `.Card.Draft`: variant pre stav konceptu, s prerušovaným tenkým rámom v odtieni bursenu a svetlým teplým sklovitým pozadím, určený na rozlíšenie nepublikovaných položiek v režime vývoja
