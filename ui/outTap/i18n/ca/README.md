# Escolta externa de clics en elements

Escolta els esdeveniments de clic de la pàgina i activa la funció de retorn quan el clic no es produeixi dins del node arrel especificat. És útil per tancar capes flotants i menús desplegables.

## Punts clau de la integració

Transmeteu el node arrel que cal protegir i `fn(event)`. Els clics dins del node arrel i els seus nodes fills s'ignoraran. Quan es tanqui la capa emergent, criqueu la funció de desvinculació que es retorna; quan es torni a obrir, vinculeu-la de nou, per evitar que una capa emergent ja oculta continuï responent als clics.

## Exemple d'ús

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paràmetres i valors de retorn

- `root`：node del contenidor límit; els clics al seu interior no activaran la funció de retorn
- `fn(event)`：funció de retorn que s'activa quan es fa clic a l'àrea externa
- Retorna una funció de neteja per eliminar l'escolta global de clics
