# Een-klik-ikoonknoppiekomponent vir kopiëring (met pop-upwenk en outomatiese herstel)

Kompakte ikoonkoppelvlak vir kopiëring; ná hoefouer of klik word die status deur 'n zwevende pop-upwenk aangedui en herstel dit outomaties ná twee sekondes.

## Voorbeeldgebruik

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrywing

- `dom`: die teikennode waaraan gekoppel word
- `textGet()`：Die funksie wat by elke klik die teks wat gekopieer moet word lees; dit moet 'n string teruggee
- Terugwaarde: `unmount()`-skoonmaakfunksie wat gebeurtenisse, tydskakelaars en taalintekeninge vernietig
