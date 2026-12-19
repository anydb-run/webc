# Captcha de selección con puntos luminosos

Sigue el orden indicado arriba y haz clic sucesivamente en tres figuras dentro de la nebulosa en movimiento. Haz clic en un número ya marcado para deshacer ese clic y los posteriores; haz clic en el botón de actualizar para cambiar de pregunta.

Ejecuta `webc add Captcha` para instalar el componente y proporciona las preguntas y los resultados de verificación mediante callbacks. Si usas el backend [hix](https://crates.io/crates/hix), ejecuta directamente `webc add Captcha.hix`. Consulta [Integración del Captcha](https://webc.site/zh/ui/Captcha.hix).

## Integración por defecto

Tras inicializar las solicitudes de todo el sitio con [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` obtiene automáticamente una pregunta, abre [Box](https://webc.site/zh/ui/Box) y reintenta la solicitud original con la respuesta. La página ya no necesita crear ventanas emergentes ni registrar funciones de envío.

## Integración independiente

Tanto la obtención de la pregunta como su envío son operaciones obligatorias; cada verificación se inicializa de forma independiente.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valores de retorno de la obtención y la verificación

Ambos callbacks pueden devolver directamente un array o devolver de forma asíncrona el mismo array. Las constantes se importan desde `./ui/Captcha/_.js`.

- `load(signal)` devuelve una pregunta `[seed, round_li, width, height]`. `seed` es el identificador de la pregunta que se devuelve tal cual al enviarla; el ancho y el alto corresponden a los píxeles de la imagen original.
- Cada ronda en `round_li` es `[kind, hint_li, image]`. Para preguntas de clic en figuras, `kind` es `KIND_ICON` (número 1). `hint_li` contiene los SVG Blob ordenados según el clic; el número de clics es `hint_li.length`. `image` es el Blob WebP de la animación.
- `submit(seed, click_li, signal)` recibe las coordenadas de la imagen original fusionadas por ronda `[[x, y], ...]`. Al superarse, devuelve `[PASS]`. Si se devuelve `[RETRY]` por respuesta incorrecta, el componente vuelve a llamar a `load`; si se devuelve `[RETRY, next]`, se muestra directamente la siguiente pregunta. `next` tiene el mismo formato de retorno que `load`.
- Si la solicitud falla, se lanza un error; el componente, si sigue montado, espera 3 segundos antes de obtener otra pregunta. Ambos callbacks reciben un `AbortSignal` y, al desmontarse, interrumpen la solicitud en curso.

## Montaje y ventanas emergentes

- `mount(dom, onDone?, challenge?)` devuelve una función de desmontaje. Al completarse, se llama a `onDone()`.
- `open(signal?, challenge?, dom?)` abre la ventana emergente vinculada. Si se completa correctamente, devuelve `true`; si se cierra o se interrumpe, devuelve `false`. Se pueden pasar una pregunta ya existente y un contenedor específico para la ventana emergente.
- Para la integración incrustada, usa `const unmount = mount(dom, onDone)` y, al abandonar la página, llama a `unmount()`.
- Si solo se necesita la integración incrustada, también se puede usar la exportación por defecto `Captcha(dom, load, submit, onDone?, challenge?)`, pasando igualmente las funciones de obtención y envío según su posición.
- Al pasar un `challenge` ya descifrado, se puede omitir la primera obtención de la pregunta.

## Demo local

La demo carga archivos estáticos desde el directorio `/captcha/` del sitio y ejecuta en un Web Worker el código Rust compartido con el servidor. El diseño, el dibujo de partículas, la codificación WebP de las animaciones y la verificación por selección de puntos se realizan íntegramente en el navegador, sin necesidad de conectarse a ninguna interfaz de negocio.

El modo incrustado y la ventana emergente mantienen cada uno su pregunta actual. Al refrescar se sustituye la pregunta anterior; si se responde incorrectamente o esta caduca, se genera una nueva. Al cerrar la ventana emergente o desmontar el componente, se termina el Worker correspondiente.

Al actualizar la demo, ejecute `./wasm.sh` y `bun tests/wasm.js` en el directorio `captcha_verify`, y copie desde `npm/` los archivos `captcha_verify.js` y `captcha_verify_bg.wasm` al directorio `public/captcha/` de este sitio.

En la integración en producción, el servidor genera las preguntas y las respuestas de verificación, y el navegador reproduce directamente las animaciones recibidas. El componente solo calcula las coordenadas de la imagen original a partir del área de la imagen de la pregunta; el escalado o el salto de línea no incluyen la barra de indicaciones en el cálculo de la posición del clic.
