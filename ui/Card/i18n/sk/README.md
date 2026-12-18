# Plynulé matované sklenené karty a zoznamy

Priesvitné karty so skleneným efektom pre odkazy/akcie a adaptívne mriežkové zoznamy; pri najazdení sa vpravo zobrazí tenká šípka a podporuje sa zvýraznenie aktívneho stavu.

## Príklad použitia

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Skopírovať komponent jedným kliknutím', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametre a exporty

- Defaultný export `Card(dom, item_li, onPick)`: namontuje mriežku kariet, kde každá položka má tvar `[name, brief, href?]` a vráti `[setList, setActive, unmount]`
- Názvový export `cardOne(dom, name, brief, href, onTap)`: namontuje jednu kartu a vracia `unmount()`
