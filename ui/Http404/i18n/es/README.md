# Componente de página de error 404

Componente interactivo con mensaje 404 centrado y un pequeño fantasma de cristal líquido, que incluye seguimiento ocular, disparo de láseres de ira y un easter egg de explosión y regeneración al hacer clic. Permite cambiar la dirección de destino y el idioma en el mismo lugar mediante `setHref` y `$i18n`.

## Ejemplo de uso

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parámetros y valores de retorno

- `dom`: elemento contenedor objetivo de montaje
- `home_href`: dirección del enlace a la página de inicio, valor predeterminado `'/'`
- `onHome(href, event)`: callback opcional para interceptar el clic en el botón de volver (usado habitualmente para redirecciones PJAX)
- Valor de retorno `[setHref, unmount]`: `setHref(next_href)` actualiza el enlace del botón de volver, `unmount()` detiene el bucle de animación, elimina las capas de láser/lienzo y destruye el componente
