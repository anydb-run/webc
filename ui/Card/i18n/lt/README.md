# Sklandžiai matiniai stiklo kortelės ir sąrašai

Permatomos stiklo tekstūros nuorodų/veiksmų kortelės ir prisitaikantis tinklelinis sąrašas; užvedus pelę dešinėje pasirodo plonas rodyklės galiukas, o aktyvioje būsenoje kortelė išryškinama.

## Prijungimo pagrindai

Iššaukite `Card(dom)` pritvirtinimui, o `init(item_li, index?)` – paprastos nuorodos parodymui; perėjimą atlieka naršyklė. Pateikus `onPick(item, index)`, spustelėjimas pirmiausia pakeičia pažymėtą elementą, o tada originalus įrašas ir indeksas perduodami atgaliniam skambiniui, kuris tvarko navigaciją. Kad pašalintumėte pabrėžimą, naudokite `setActive(-1)`, o paliekant puslapį iššaukite `unmount()`.

## Naudojimo pavyzdys

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Vieno paspaudimo kopijavimo komponentas', '/Copy']], 0)
```

## Parametrai ir eksportas

- `Card(dom, onPick?)` grąžina `[init, setActive, unmount]`. Kiekvienas įrašas – `[name, brief, href?]`. Kai `init` indekas praleidžiamas, išlieka dar galiojanti pažymėto elemento pozicija.
- Vardinis eksportas `cardOne(dom, name, brief, href, onTap)`: prijungia vieną kortelę ir grąžina `unmount()`
- `.Card > .Name` naudoja horizontalų flex išdėstymą ir leidžia eilutėms lūžti, kad šalia pavadinimo būtų galima greta rodyti būsenos etiketes
- `.Card.Draft`: juodraščio būsenos variacija – naudoja brūkžninę gintarinę ploną rėmelę ir šviesią šiltą stiklinę fono spalvą, skirta nepublikuotus įrašus atskirti kūrimo režime
