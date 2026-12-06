# Enrutamiento SPA ligero con History API

Herramienta de enrutamiento SPA en JS puro basada en la History API del navegador (solo para entorno web, no compatible con Lynx). Intercepta automáticamente enlaces relativos del mismo origen y soporta la navegación hacia adelante y atrás.

## Ejemplo de uso

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## API exportada

- `pathNorm(pathname)`: Elimina las barras diagonales sobrantes al inicio y al final de la ruta y la normaliza
- `routeInit(onRoute, skip_li)`: Escucha el evento `popstate` y los clics en `<a>` dentro del sitio (por omisión omite prefijos de rutas estáticas como `/doc/`, `/ls/`, etc.) y devuelve `[go, unmount]`
