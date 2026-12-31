# Apaļā matētā stikla atpakaļpoga

Apaļā matētā stikla atpakaļpoga, kas atbilst vispārējo rīku pogu specifikācijai, atbalsta pāreju pēc saites un pielāgotu klikšķa atgriezenisko saiti.

## Piekļuves galvenie punkti

Tikai atsaucei pāriet `Back(dom, href)`. Pievienojot maršrutizāciju, pāriet arī `onTap(event)` — komponents bloķē atsauces noklusējuma pārvirzījumu, un atpakaļsauce nosaka galamērķi. Tīrai pogai izmanto tukšu adresi. Noņemot navigāciju, izsauces atgriezto atvienošanas funkciju.

## Lietošanas piemērs

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametri un atgrieztā vērtība

- `dom`: pieslēgšanas saimniegelements
- `href`: pārejas saites adrese, noklusējuma vērtība — `'/'`; ja tiek norādīta tukša virkne, tiek atveidota noklikšķināma poga
- `onTap(e)`: neobligāta klikšķa atgriezeniskā saite
- Atgrieztā vērtība: `unmount()` — tīrīšanas funkcija, kas noņem elementu un atbrīvo notikumu un valodas abonementus
