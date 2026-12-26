# Blou ring-seksie-onderkop

’n Ligte hoofstukopskrif wat met ’n `#0071e3` blou uitgeholde ringmerk gemerk is, wat die koppel van bykomende beheergleuwe aan die regterkant ondersteun.

## Sleutelpunte vir integrasie

Gee net `O(dom, title)` om 'n subkop te genereer. Wanneer 'n bedieningsknoppie regs benodig word, verskaf `rightRender(extra)` en gee die gebeurtenis-ontkoppelingsfunksie as terugwaarde aan die kopkomponent om dit op te ruim. `setTitle(text)` behou die regterkant se inhoud wanneer die kop opgedateer word.

## Gebruiksvoorbeeld

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentasie')
```

## Parameters en teruggawes

- `dom`：die gasherelement waaraan gekoppel word
- `title`：die opskrifteks
- `rightRender(extra)`：’n opsionele regtergleuf-afbeeldingsfunksie, wat ’n skoonmaakfunksie kan teruggee
- Gee `[setTitle, unmount]` terug：die opskrif-bywerkfunksie en die ontkoppel-skoonmaakfunksie
