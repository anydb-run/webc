# Vienas klikšķa kopēšanas pogas komponents (ar veiksmes paziņojumu un automātisku atiestatīšanu)

Platformām neatkarīgs kopēšanas komponents, kas tīmeklī un Lynx darbojas, izmantojot vienu un to pašu funkcionālo pamatprimitīvu kopumu.

## Lietošanas piemērs

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametru apraksts

- `dom`: pieslēgšanas mērķa mezgls
- `textGet`: funkcija `() => string`, kas tiek izsaukta, noklikšķinot uz kopēšanas, lai nolasītu kopējamo tekstu
- Atgriežamā vērtība: `unmount()` tīrīšanas funkcija, kas iznīcina notikumus un valodas abonementus
