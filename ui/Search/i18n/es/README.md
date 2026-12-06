# Componente de búsqueda global para el panel de comandos

Botón de búsqueda circular con efecto de vidrio esmerilado, combinado con un panel de filtros emergente. Admite los atajos `/` y `Cmd+K`, la selección con las teclas de flecha arriba/abajo y un diseño adaptable al teclado virtual en dispositivos móviles.

## Ejemplo de uso

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Copiar componente con un clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parámetros y exportaciones

- Exportación por defecto `Search(dom, listGet, pop_dom, onPick)`: monta el botón de búsqueda y el atajo global, y devuelve `unmount()`
- Exportación con nombre `searchOpen(pop_dom, listGet, onPick, onClose)`: muestra directamente el panel de búsqueda y devuelve la función de cierre
- `listGet`: admite un array o una función síncrona/asíncrona que devuelva una lista en formato `[name, brief, href?]`
