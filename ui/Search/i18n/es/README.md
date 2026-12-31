# Componente de búsqueda global para el panel de comandos

Botón de búsqueda circular con efecto de cristal esmerilado junto a un panel de filtros emergente; soporta los atajos `/` y `Cmd+K`, actualización automática de la fuente de datos de búsqueda sin recargar al cambiar de idioma, selección con las flechas arriba/abajo del teclado y diseño adaptable al teclado virtual en móviles.

## Puntos clave de integración

Abre el panel para escribir. El componente carga a la vez el módulo de lista de búsqueda y los datos; mientras espera se muestra `Load` y, si falla, se puede reintentar. Al seleccionar un resultado, `onPick(item)` recibe la entrada completa y la app decide cómo navegar. Si solo se quiere abrir el panel una vez, se llama a `searchOpen` y se guarda la función de cierre que devuelve.

## Ejemplo de uso

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Si los datos provienen del diccionario del componente, se puede inicializar directamente en la callback del diccionario. Cuando cambia el idioma, se vuelve a llamar a `init`; el panel ya abierto refresca los resultados con la nueva lista y conserva el término de búsqueda.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Al cerrar la página, se llama primero a `un_i18n()` para liberar las suscripciones externas y luego a `unmount()` para cerrar el panel y liberar las combinaciones de teclas.

## Parámetros y exportaciones

- Se llama a `Search(dom, pop_dom, onPick?)` para montar el botón de búsqueda y las combinaciones de teclas; devuelve `[init, unmount]`. Con `init(sourceGet)` se configura o reemplaza la función de carga.
- Exportación con nombre `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: muestra directamente el panel de búsqueda y devuelve la función de cierre
- `sourceGet(lang, signal)` recibe el código de idioma y una señal de cancelación opcional; devuelve un array de entradas o una Promise que se resuelve a ese array. Cada entrada es `[name, brief, href?]`: nombre, descripción breve y enlace opcional. Si no hay resultados, se devuelve `[]`. Al cambiar el idioma, sustituir la fuente de datos o cerrar el panel, la señal anterior se cancela y los resultados tardíos no sobrescriben la lista nueva.
- `onPick(item)` recibe la entrada completa seleccionada; no requiere valor de retorno. El componente cierra el panel inmediatamente después de llamarla.
