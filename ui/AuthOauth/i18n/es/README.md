# Plugin de inicio de sesión mediante autenticación de terceros

Plugin independiente para el inicio de sesión con cuentas de terceros orientado a [Auth](../Auth/). Inyecta de forma opcional las devoluciones de llamada de autorización y la lista de plataformas, y carga dinámicamente [DropBar](../DropBar/) al abrir el formulario de inicio de sesión.

## Uso

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Los parámetros se pasan por posición: `(authorize, provider_li)`.
- El formato de cada elemento es `[Nombre visible, clase CSS, ID numérico de la plataforma]`; el ID debe evitar el rango de `1` a `8`.
- `provider_li.js` incluye nueve plataformas de uso frecuente con sus correspondientes estilos de icono; al definir plataformas personalizadas, no es necesario importar este archivo.
