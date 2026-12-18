# Vienas klikšķa ikonu pogas kopēšanas komponents (ar uzpeldošu informācijas paneli un automātisku atiestatīšanu)

Kompakts ikonu kopēšanas kontroles elements, kurš pēc kursora novietošanas vai klikšķa rāda statusu ar uzpeldošu informācijas paneli un pēc divām sekundēm automātiski atgriežas sākotnējā stāvoklī.

## Lietošanas piemērs

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametru apraksts

- `dom`: pieslēgšanas mērķa mezgls
- `textGet()`：funkcija, kas ikreiz pēc klikšķa nolasāma kopējam tekstam un obligāti jāatgriež virkne
- Atgrieztā vērtība: `unmount()` — tīrīšanas funkcija, kas noņem notikumu reģistrus, taimerus un valodas abonementus
