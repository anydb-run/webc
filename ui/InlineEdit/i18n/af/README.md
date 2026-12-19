# Bewerk 'n enkele reël teks ter plekke

Geskik vir kort teks soos gebruikersname en byname. Klik op die potlood of dubbelklik op die huidige waarde; die invoerveld vervang die vertoonde reël en merk die oorspronklike teks. Druk Enter of klik die merkteken om te stoor, of druk Esc of klik die kruisie om te kanselleer. Wanneer die fokus wegbeweeg, word die konsep behou.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('gebruikersnaam', 'Dié gebruikersnaam is reeds beset')
```

- `rename(value)` ontvang die teks met voorste en agterste spasies verwyder. Dit gee `1` terug indien die stoor suksesvol is, `0` indien dit geweier word, en gooi 'n fout indien daar 'n netwerkprobleem is. Asynchrone terugvoer word ondersteun.
- Leë inhoud kan nie ingedien word nie. Indien die inhoud onveranderd bly, word die invoerveld direk toegemaak. Indien stoor misluk, word die invoer behou en kan dit na wysigings weer probeer word. Die opsionele `onSaved(value)` word slegs aangeroep wanneer die werklike verandering suksesvol is.
- Die laaste parameter is die oorspronklike invoerveld se `autocomplete`, met `off` as verstek.
- `init(title, invalid?)` werk die etiket en weieringsboodskap by. Dit kan weer aangeroep word wanneer taal gewissel word, terwyl die huidige invoer onveranderd bly.
- 'n Eksterne knoppie kan `start()` aanroep om redigering te begin. Roep `unmount()` aan wanneer die bladsy verlaat word.

Wanneer verskeie invoervelde saam ingedien word, kan [EditRow](https://webc.site/zh/ui/EditRow) se `editForm` gebruik word om die vorm op 'n afsonderlike bladsy te koppel.
