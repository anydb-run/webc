# Zirkulu urdinaren atalaren azpititulu

`#0071e3` urdineko zirkulu hutsaren markadun atal-titulu arina; eskuinean kontrol-elementu gehigarriren bat muntatzeko ataka onartzen du.

## Erabilera-adibidea

```js
const [setTitle, unmount] = O(section_el, 'Osagaiaren dokumentazioa')
```

## Parametroak eta itzulketak

- `dom`: muntatzeko ostalari-nodoa
- `title`: izenburuaren testua
- `rightRender(extra)`: aukeran eskuineko atakaren errendatze-funtzioa; garbitze-funtzio bat itzul dezake
- Itzultzen du `[setTitle, unmount]`: izenburua eguneratzeko funtzioa eta deskargatzeko garbitze-funtzioa
