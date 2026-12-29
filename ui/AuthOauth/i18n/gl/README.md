# Complemento de inicio de sesión mediante autorización de terceiros

Complemento independente de inicio de sesión con contas de terceiros orientado a [Auth](../Auth/), que inxecciona segundo a necesidade as devolucións de autorización e a lista de plataformas, e carga dinamicamente [DropBar](../DropBar/) ao abrir o formulario de inicio de sesión.

## Uso

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Os parámetros pásanse por posición: `(authorize, provider_li)`.
- Cada elemento ten o formato `[Nome de visualización, clase CSS, ID numérico da plataforma]`; o ID debe evitar os valores do `1` ao `8`.
- `provider_li.js` inclúe nove plataformas de uso habitual cos estilos de iconas correspondentes; para plataformas personalizadas, non é necesario importar dito ficheiro.
