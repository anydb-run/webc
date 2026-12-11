# Naatlose matglas-kaarte en -lyste

Deurlopende glasagtige skakel-/bedieningskaarte en ’n selfpassende roosterlys; by muisbeweging verskyn ’n dun pyl aan die regterkant, met aktiewe-toestand-uitligting.

## Gebruiksvoorbeeld

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Kopieer die komponent met een klik', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameters en uitvoer

- Standaard uitvoer `Card(dom, item_li, onPick)`: koppel die kaartrooster; elke item is `[name, brief, href?]`, en lewer `[setList, setActive, unmount]` terug
- Naamgevoerde uitvoer `cardOne(dom, name, brief, href, onTap)`: koppel ’n enkele kaart en gee `unmount()` terug.
