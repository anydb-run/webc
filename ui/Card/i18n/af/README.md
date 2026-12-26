# Naatlose matglas-kaarte en -lyste

Deurlopende glasagtige skakel-/bedieningskaarte en ’n selfpassende roosterlys; by muisbeweging verskyn ’n dun pyl aan die regterkant, met aktiewe-toestand-uitligting.

## Integrasiepunte

Roep `Card(dom)` aan om te koppel, en gebruik `init(item_li, index?)` om gewone skakelaars te vertoon; die blaaier hanteer dan die oorskakeling. Wanneer `onPick(item, index)` oorgedra word, skakel 'n klik eers die geselekteerde item, en gee dan die oorspronklike item en indeks aan die terugroepfunksie; die toepassing hanteer dan die navigasie. Gebruik `setActive(-1)` om die beklemtoning uit te vee en roep `unmount()` aan wanneer jy die bladsy verlaat.

## Gebruiksvoorbeeld

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Een-kliks-kopieerkomponent', '/Copy']], 0)
```

## Parameters en uitvoer

- `Card(dom, onPick?)` gee `[init, setActive, unmount]` terug. Elke item is van die vorm `[name, brief, href?]`. Wanneer `init` die indeks weglaat, word 'n steeds geldige seleksie behou.
- Naamgevoerde uitvoer `cardOne(dom, name, brief, href, onTap)`: koppel ’n enkele kaart en gee `unmount()` terug.
- `.Card > .Name` gebruik 'n horisontale flex-uitleg met omskakeling om status-etikette langs die titel naas mekaar te vertoon
- `.Card.Draft`: konsekwariantie wat 'n gestippelde amberkleurige dun rand en 'n lig-warm glasagtige agtergrondkleur gebruik, om ongepubliseerde items in die ontwikkelingsmodus te onderskei
