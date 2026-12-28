# Configuración de solicitudes del sitio

Ejecute `webc add net` para instalar el componente y use `init(url)` para configurar la dirección de solicitud del sitio.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` acepta una cadena de URL completa de HTTP o HTTPS. La ruta de solicitud comienza con una sola barra `/`, por ejemplo `apiUrl('/user')`. Si no se ha configurado la URL, la llamada producirá un error.
- `setFetch(fn)` inyecta la función de transporte `(url, init) => Promise<Response>`. `langFetch` añade las cabeceras de idioma antes de enviar.
- El callback de `setOnError(fn)` recibe la dirección de solicitud y el código de estado o el objeto de error. Una interrupción voluntaria no dispara el callback de error.
- Al salir del sitio, llame a `offError()` para desregistrar el callback y a `unset()` para desvincular la URL.

## Valores de retorno de la interfaz HTTP

`apiUrl(path)` devuelve la cadena de URL completa concatenada. Todas las siguientes funciones de solicitud aceptan `(path, init?)` y, por defecto, incluyen las credenciales y el encabezado de idioma actual. Usa `await` para leer el resultado.

- `fReq` devuelve el `Response` original, lo que permite leer los encabezados o el flujo de la respuesta.
- `fTxt` devuelve la cadena de texto del cuerpo; si el cuerpo está vacío, devuelve una cadena vacía.
- `fJson` devuelve el valor JSON analizado; si el cuerpo está vacío, devuelve `undefined`, y si el formato es incorrecto, lanza una excepción de análisis.
- `fBin` devuelve un `Uint8Array`, adecuado para leer datos binarios como CAPTCHA.
- `fRaw` devuelve `[status, bytes]`, es decir, el código de estado numérico y un `Uint8Array`. Omite la comprobación unificada de estados HTTP y el callback de error; en caso de fallo de red, lanza directamente una excepción.

Las cuatro primeras funciones comparten el mismo manejo de errores de `fReq`. Si la solicitud de red falla, se lanza el error original. Cuando el estado HTTP es 2xx, 0, 301 o 304, se devuelve la respuesta; cualquier otro estado activa el callback de error y lanza el `Response` original.
