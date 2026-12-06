# Componente de búsqueda global para el panel de comandos

Botón de búsqueda circular con efecto de cristal esmerilado junto a un panel de filtros emergente; soporta los atajos `/` y `Cmd+K`, actualización automática de la fuente de datos de búsqueda sin recargar al cambiar de idioma, selección con las flechas arriba/abajo del teclado y diseño adaptable al teclado virtual en móviles.

## Ejemplo de uso

```js
// Opción 1: pasar un cargador de listas `(lang) => lista` que actualice automáticamente los datos sin recargar al cambiar de idioma
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Opción 2: en conjunto con $i18n, empujar activamente la lista más reciente (se aplica de inmediato mientras el panel esté abierto)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parámetros y exportaciones

- Exporta por defecto `Search(dom, source, pop_dom, onPick)`: monta el botón de búsqueda y los atajos de teclado globales, y devuelve `[setList, unmount]`.
- Exporta con nombre `searchOpen(pop_dom, source, onPick, onClose)`: abre directamente el panel de búsqueda emergente y devuelve la función de cierre.
- `source`: admite un array de listas `[name, brief, href?]` o una función de carga dinámica `(lang) => list | Promise<list>`.
