# Botón de retroceso circular con efecto de vidrio esmerilado

Botón de retroceso circular con efecto de vidrio esmerilado, con las mismas especificaciones que los botones de herramientas globales, compatible con redirecciones por enlace y callbacks de clic personalizados.

## Puntos clave de la integración

Al enlazar, basta con pasar `Back(dom, href)`. Al integrarlo con el enrutador, pase además `onTap(event)`; el componente impedirá el salto predeterminado del enlace y el callback determinará el destino. Para botones sin navegación, use una URI vacía. Al eliminar la navegación, llame a la función de desmontaje devuelta.

## Ejemplo de uso

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión donde se adjunta el elemento
- `href`: dirección del enlace de redirección, por defecto `'/'`; si se pasa una cadena vacía, se renderiza como botón clicable
- `onTap(e)`: callback opcional de clic
- Valor de retorno: función de limpieza `unmount()`, que elimina el nodo y libera las suscripciones a eventos e idioma
