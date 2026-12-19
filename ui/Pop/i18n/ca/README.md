# Component lleuger de bombolles flotants d'estat vitri per a indicacions

El globus de text es pot col·locar a sobre, a sota, a l'esquerra o a la dreta de l'element que el desencadena. Es mostra en passar-hi el punter o en tenir-lo enfocat amb el teclat, i es pot amagar en retirar el punter. Per mantenir el globus visible o interactuar-ne amb el contingut, crida `setOpen(true)`; en acabar, crida `setOpen(false)` per desfer-ne la fixació.

## Punts clau de la integració

Calen dues funcions de renderització, una per crear la zona desencadenant i una altra per al contingut del globus. Totes dues poden retornar una funció de neteja. Per al control manual, crida `setOpen(true, cls)` per obrir-lo i aplicar-hi l'estil d'estat; crida `setOpen(false)` per tancar-lo, i `unmount()` per alliberar les dues zones.

## Exemple d'ús

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Paràmetres i valors retornats

- `dom`: node host on es fa el muntatge
- `triggerRender(trig)`: munta el contingut de l'àrea desencadenant i pot retornar una funció de neteja
- `popRender(tip)`: munta el contingut de la bombolla i pot retornar una funció de neteja
- `pos`: direcció d'aparició; admet `'top'`, `'bottom'`, `'left'` i `'right'`; el valor per defecte és `'top'`. Quan s'utilitza `'start'` o `'end'`, el globus canvia automàticament de costat segons la direcció d'escriptura de la pàgina.
- `cls`: classe addicional que s'afegeix al node arrel
- retorna `[setOpen, unmount]`: `setOpen(open, extra_cls)` serveix per activar o desactivar de manera controlada i afegir classes d'estat (com ara `'Done'`), mentre que `unmount()` serveix per desmuntar i netejar
