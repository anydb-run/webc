# Een-klik-ikoonknoppiekomponent vir kopiëring (met pop-upwenk en outomatiese herstel)

Wanneer daar oorgebeweg word, word 「Kopieer」 vertoon. Nadat dit na die klembord geskryf is, word 「Gekopieer」 vertoon; wanneer die blaier weier om te skryf, word 「Kopieer het misluk」 vertoon. Die wenk stel na twee sekondes outomaties terug.

## Belangrike integrasiepunte

Teken die funksie wat die teks ophaal na `Copy(dom, textGet)`. Byvoorbeeld, om die inhoud van 'n invoerveld te kopieer, gebruik `Copy(dom, () => input.value)`; die huidige waarde word slegs gelees wanneer daar geklik word. Wanneer die teks verander, hoef dit nie weer gekoppel te word nie. Roep die teruggegee dekoppelfunksie aan wanneer jy die bladsy verlaat.

## Voorbeeldgebruik

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrywing

- `dom`: die teikennode waaraan gekoppel word
- `textGet()`：Die funksie wat by elke klik die teks wat gekopieer moet word lees; dit moet 'n string teruggee
- Terugwaarde: `unmount()`-skoonmaakfunksie wat gebeurtenisse, tydskakelaars en taalintekeninge vernietig
