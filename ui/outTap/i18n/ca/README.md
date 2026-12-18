# Escolta externa de clics en elements

Escolta els esdeveniments de clic de la pàgina i activa la funció de retorn quan el clic no es produeixi dins del node arrel especificat. És útil per tancar capes flotants i menús desplegables.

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
