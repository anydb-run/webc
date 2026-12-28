# Barra de navegación flotante y transparente para techo

Barra de navegación con ranuras a ambos lados, transparente y sin bordes, que comparte los tokens de diseño `Lg` `--w-max` y `--pad-x` para alinear su contenido izquierdo y derecho con el contenido inferior; se contrae automáticamente al desplazarse hacia abajo dentro del contenedor de desplazamiento y reaparece al desplazarse hacia arriba, y exporta `[onNav, navEmit]` basados en `rx.hook(true)` para sincronizar toda la página con estados externos como `--nav-top`.

## Puntos clave de la integración

`dom` se usa para alojar la navegación, y `scroll_view` es el contenedor donde ocurre realmente el desplazamiento. El contenido de los lados izquierdo y derecho se monta respectivamente en los dos nodos devueltos. El callback opcional `onState(hidden, floated)` recibe los estados de visibilidad y flotación. Al desmontar la página, se limpian los subcomponentes, las suscripciones externas y la navegación.

## Ejemplo de uso

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parámetros y exportaciones

- Exportación por defecto `Nav(dom, scroll_view, onState)`: monta las ranuras izquierda y derecha y la escucha de visibilidad al desplazarse; devuelve `[left, right, unmount]`
- Exportaciones con nombre `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: vinculan nodos de navegación existentes y comparten la notificación del estado de visibilidad
