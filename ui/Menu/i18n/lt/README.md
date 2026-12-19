# Lubinis matinis šoninės juostos naršymo meniu

Sklandžiai veikiantis skysto stiklo lubinis šoninis navigacijos skydelis (be išorinio šešėlio), per `var(--nav-top, 68px)` sklandžiai prisitaikantis prie viršutinės navigacijos juostos, kai ji slepiama arba rodoma, nustatantis poziciją ir apribodamas matomos srities aukštį. Jame integruota pavadinimų skiriamoji linija, kelių lygių įtraukos (`.L3`) ir kairėje esanti mėlyna žyma, rodanti dabartinę būseną. Palaikomas dinaminis CSR atvaizdavimas ir progresyvi SSG hidratacija.

## Prieigos pagrindai

Pateikite `[label, href, active, level]` sąrašą, kad išsaugotumėte natūralią nuorodų elgseną. Kai reikia svetainės vidinės navigacijos, pateikite `onPick(href, index, label)`; pasirinktas elementas bus atnaujintas pirmiausia. Esamą statinį meniu galima tiesiogiai susieti naudojant `menuHydrate`. Atliekant atjungimą, iškvieskite atitinkamą valymo funkciją.

## Naudojimo pavyzdys

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentacija', [
  ['Pradžia', '#start', true],
  ['Struktūra', '#tree', false, 3]
])

// Progresyviąja hidratacija atvaizduojamas statinis DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrai ir eksportas

- `Menu(dom, onPick = null, cls = '')` prijungia šoninę juostą ir grąžina `{ root, init, setActive, unmount }`. `cls` pridedamas prie pagrindinio elemento klasių.
- `init(title, item_li)` sinchroniškai atnaujina pavadinimą ir nuorodų sąrašą. Kiekvienas elementas yra `[label, href, active?, level?]`; jei `level` didesnis nei 2, naudojamos įtraukos klasės, tokios kaip `.L3`, o praleidus reikšmė laikoma pirmo lygio elementu. Jei pavadinimas yra tuščias, pavadinimų juosta paslepiama.
- `setActive(indexOrHref)` atnaujina dabartinį elementą pagal indeksą, pradedant nuo nulio, arba nuorodos adresą, ir pastumia jį į matomą vietą.
- Pateikus `onPick(href, index, label)`, prieš spaudžiant nuorodą atnaujinamas dabartinis elementas, stabdomas natūralus perėjimas ir iškviečiamas grąžinamasis kvietimas; jį įvykdžius, navigaciją nusprendžia programa.
- Vardinis eksportas `menuHydrate(root, onPick = null)`: tiesiogiai perima iš anksto atvaizduotą `.Menu` elementą ir grąžina `[setActive, unmount]`. Jei elemente trūksta `.MenuList`, grąžinamos tuščios operacijos funkcijos.
