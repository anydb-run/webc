# Configuración global de red e interfaces

Módulo ligero de configuración global y herramientas de solicitud basado en `@i18n.site/icode/hix/net.js`, sin modificar `globalThis.fetch`.

- `netConf(opt_li)`: configura el prefijo global de la API, la capa de transporte, el procesador de códigos de verificación y el callback de errores mediante una lista de tuplas `[constante_de_clave, valor]`
- `apiUrl(path)`: concatena la ruta relativa al prefijo global `NET_API` (`CONF[NET_BASE]`); las direcciones absolutas se devuelven sin modificación
- `fReq` / `fTxt` / `fJson` / `fBin`: por defecto, incluyen credenciales y adjuntan automáticamente el encabezado de idioma actual de `@webc.site/i18n` (`accept-language`); en caso de fallo de red o estado no exitoso, activan automáticamente `NET_ON_ERR`
- `fRaw(url, init)`: concatena `apiUrl`, incluye credenciales y `accept-language`, y devuelve `[status, Uint8Array]` para componentes de interacción binaria que necesiten distinguir los códigos de estado por sí mismos
- `optPick(opt_li, key)`: lee un elemento de configuración desde una lista `[[clave, valor], ...]` siguiendo el orden de sobrescritura posterior

## Constantes de configuración

- `NET_API`: prefijo principal de la API; se establece mediante `set(NET_BASE, val)`
- `NET_FETCH`: función de transporte personalizada `(url, init) => Promise<Response>`; pasar `null` restaura el `fetch` nativo
- `NET_ON_CAPTCHA`: función de procesamiento de códigos de verificación registrada con `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: callback global de errores `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configurar el prefijo global de la interfaz, el pop-up de verificación y los mensajes de error
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
