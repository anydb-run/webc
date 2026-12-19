# Integrar captcha en las solicitudes de hix

El backend en Rust de [hix](https://crates.io/crates/hix) utiliza [hix_captcha](https://crates.io/crates/hix_captcha) para gestionar las solicitudes de captcha y [captcha_verify](https://crates.io/crates/captcha_verify) para generar y validar los desafíos. En el frontend, ejecutar `webc add Captcha.hix` instala simultáneamente el componente de captcha y las dependencias de red.

## Demostración local

En el directorio `demo` del repositorio de Hix, ejecuta `./build.sh` y, a continuación, `PORT=18762 ./target/debug/hix_demo`. La demostración interactiva de esta página obtiene un desafío real mediante `POST /captcha` y muestra las dimensiones de la imagen y el tamaño en WebP. Una vez completada la selección, se llama a `todo.verify` para que Rust lo verifique. Si la respuesta es incorrecta, se proporciona un nuevo desafío, mientras que los datos de la tarea pendiente se mantienen sin cambios.

Si solo deseas probarlo en el navegador, abre la demostración sin conexión de [Captcha](https://webc.site/zh/ui/Captcha).

## Configuración predeterminada para todo el sitio

Tras ejecutar `webc add api`, llama a [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` ya está vinculado a la ventana emergente del captcha. Su única función es configurar la función de obtención del desafío; la respuesta la devuelve el adaptador al RPC original.

Las solicitudes que requieren verificación se encolan en orden. La ventana emergente y el componente de captcha solo se abren cuando llega el turno de la solicitud actual; durante este proceso se muestra `Load`. Si se cancela la solicitud o se cierra la sesión del sitio, no se montará ningún captcha ya caducado.

## Activar el captcha por separado

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personalizar la obtención del desafío

Edita `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registra la función de obtención del desafío y devuelve una función de cancelación. La función predeterminada `load(signal)` recibe un `AbortSignal` y devuelve un `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Selección mediante puntos luminosos

Por defecto, cada desafío consta de una ronda. El componente envía directamente al navegador el WebP animado devuelto por el servidor, que muestra tres iconos de indicación en secuencia. Una vez que el usuario completa la selección, el adaptador codifica el identificador del desafío y las coordenadas de la imagen original como respuesta y reintenta la llamada actual. Al cambiar de desafío, se liberan las direcciones temporales de la animación y los iconos de indicación anteriores.

## Resultados de la obtención y el envío del desafío

- El cuerpo de la respuesta de `POST /captcha` contiene el desafío en formato binario de hix. El adaptador lo decodifica como `[seed, round_li, width, height]` y lo entrega a [Captcha](https://webc.site/zh/ui/Captcha). Si la solicitud falla, se lanza un error.
- `send(answer)` reintenta el RPC original con la respuesta codificada. Cuando se vuelve a encontrar un captcha, devuelve los bytes del desafío; un arreglo de bytes vacío indica que es necesario obtener un nuevo desafío. Devolver `true` indica que el proceso del captcha ha finalizado; el resultado o error del RPC original sigue siendo recibido por el llamador original.
- Cuando una solicitud normal o de flujo recibe `STATE_CAPTCHA` en el primer fotograma, se abre automáticamente la ventana emergente. Si ya existe un desafío, se muestra directamente; solo se solicita `POST https://api.example.com/v1/captcha` si falta un desafío o se hace clic en actualizar.
- El cliente reintenta por separado la llamada original y escribe la respuesta en `extra_li` del cuerpo de la solicitud, con el tipo `EXTRA_CAPTCHA_ANSWER`. La respuesta se utiliza directamente en formato binario, mientras que las demás extensiones se mantienen sin cambios. Si la respuesta es incorrecta, se cambia de desafío en la misma ventana emergente. Cuando es necesario verificar antes de enviar la solicitud de negocio, se llaman a `reqCap` o `streamCap`.
- Las múltiples solicitudes abren ventanas emergentes de forma secuencial y cada una envía su propia respuesta. Al cerrar una ventana emergente, la solicitud correspondiente finaliza con un `AbortError`. Antes de cambiar de sitio, llama a `unset()` para cerrar la ventana emergente, cancelar la cola y desactivar la configuración.
