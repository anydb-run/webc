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

// Opción 2: en combinación con $i18n, se envía activamente la función de carga más reciente (surte efecto inmediato durante el tiempo que el panel está abierto)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parámetros y exportaciones

- Exportación por defecto `Search(dom, source, pop_dom, onPick)`: monta el botón de búsqueda y los atajos de teclado globales, devuelve `[setList, unmount]`; `setList(nextSource)` también acepta una función de carga
- Exportación por nombre `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: abre directamente el panel de búsqueda y devuelve la función de cierre
- `source(lang)`: función de carga que devuelve una lista `[name, brief, href?]` o una Promise; se vuelve a llamar automáticamente al cambiar de idioma
