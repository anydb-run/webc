# Botón de retroceso circular con efecto de vidrio esmerilado

Botón de retroceso circular con efecto de vidrio esmerilado, con las mismas especificaciones que los botones de herramientas globales, compatible con redirecciones por enlace y callbacks de clic personalizados.

## Ejemplo de uso

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión donde se adjunta el elemento
- `href`: dirección del enlace de redirección, por defecto `'/'`; si se pasa una cadena vacía, se renderiza como botón clicable
- `onTap(e)`: callback opcional de clic
- Valor de retorno: función de limpieza `unmount()`, que elimina el nodo y libera las suscripciones a eventos e idioma
