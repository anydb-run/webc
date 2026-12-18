# Component lleuger de bombolles flotants d'estat vitri per a indicacions

Munta bombolles flotants en les quatre direccions (superior, inferior, esquerra i dreta) al voltant de l'element desencadenant; es mostren de manera suau en passar-hi el cursor, obtenir-ne el focus o activar-se de manera controlada.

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
- `pos`: direcció d'aparició; admet `'top'`, `'bottom'`, `'left'` i `'right'`; per defecte, `'top'`
- `cls`: classe addicional que s'afegeix al node arrel
- retorna `[setOpen, unmount]`: `setOpen(open, extra_cls)` serveix per activar o desactivar de manera controlada i afegir classes d'estat (com ara `'Done'`), mentre que `unmount()` serveix per desmuntar i netejar
