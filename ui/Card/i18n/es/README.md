# Tarjetas y listas de vidrio esmerilado sin costuras

Tarjetas de enlace/acción con textura de vidrio translúcido y listas de cuadrícula adaptativas; al pasar el cursor, aparece una flecha fina a la derecha y se admite el resaltado en estado activo.

## Ejemplos de uso

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Copiar componente con un solo clic', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parámetros y exportaciones

- Exportación por defecto `Card(dom, item_li, onPick)`: monta la cuadrícula de tarjetas, cada elemento es `[name, brief, href?]`, devuelve `[setList, unmount, setActive]`
- Exportación nombrada `cardOne(dom, name, brief, href, onTap)`: monta una única tarjeta y devuelve `unmount()`
