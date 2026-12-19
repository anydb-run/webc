# Vienas klikšķa ikonu pogas kopēšanas komponents (ar uzpeldošu informācijas paneli un automātisku atiestatīšanu)

Virsuzvedot, tiek parādīts „Kopēt". Pēc ierakstīšanas starpliktuvē tiek parādīts „Nokopēts", bet, ja pārlūkprogramma atteicas ierakstīt, tiek parādīts „Kopēšana neizdevās". Paziņojums automātiski atiestatās pēc divām sekundēm.

## Pievienošanas pamatprincipi

Pārnesiet funkciju, kas iegūst tekstu, uz `Copy(dom, textGet)`. Piemēram, lai nokopētu ievades lauka saturu, izmantojiet `Copy(dom, () => input.value)`, lai pašreizējo vērtību nolasītu tikai klikšķa laikā. Ja teksts mainās, atkārtota montēšana nav nepieciešama. Atstājot lapu, izsauciet atgriezto atvienošanas funkciju.

## Lietošanas piemērs

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametru apraksts

- `dom`: pieslēgšanas mērķa mezgls
- `textGet()`：funkcija, kas ikreiz pēc klikšķa nolasāma kopējam tekstam un obligāti jāatgriež virkne
- Atgrieztā vērtība: `unmount()` — tīrīšanas funkcija, kas noņem notikumu reģistrus, taimerus un valodas abonementus
