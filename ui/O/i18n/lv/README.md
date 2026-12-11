# Zilā gredzena sadaļas apakšvirsraksts

Viegls sadaļas virsraksts ar `#0071e3` zilas krāsas doba gredzena marķieri, kas atbalsta papildu vadīklu ligzdas montāžu labajā pusē.

## Lietošanas piemērs

```js
const [setTitle, unmount] = O(section_el, 'Komponentu dokumentācija')
```

## Parametri un atgriežamās vērtības

- `dom`: montāžas saimniekmezgls
- `title`: virsraksta teksts
- `rightRender(extra)`: neobligāta labās puses ligzdas renderēšanas funkcija, kas var atgriezt tīrīšanas funkciju
- Atgriež `[setTitle, unmount]`: virsraksta atjaunināšanas funkciju un atinstalēšanas tīrīšanas funkciju
