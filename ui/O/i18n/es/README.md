# Subtítulo de sección de anillo azul

Título de sección ligero con marcador de anillo hueco azul `#0071e3`, compatible con el montaje de ranuras de controles adicionales en el lado derecho.

## Puntos clave de integración

Con pasar solo `O(dom, title)` es suficiente para generar el título de la sección. Si se necesita colocar un botón de acción a la derecha, proporcione `rightRender(extra)`; la función de desvinculación de eventos se devolverá al componente del título para su limpieza. Al actualizar el título con `setTitle(text)`, se mantendrá el contenido de la derecha.

## Ejemplo de uso

```js
const [setTitle, unmount] = O(section_el, 'Documentación del componente')
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `title`: texto del título
- `rightRender(extra)`: función de renderizado opcional para la ranura derecha; puede devolver una función de limpieza
- Devuelve `[setTitle, unmount]`: función de actualización del título y función de limpieza de desmontaje
