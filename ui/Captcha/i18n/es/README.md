# Captcha de selección binaria multironda

Componente de verificación por selección basado en el protocolo de codificación binaria `@i18n.site/icode`, con integración nativa para la obtención de desafíos mediante `POST /captcha`, recarga en el mismo lugar ante fallos, cambio multilingüe en tiempo real y cola FIFO de ventanas emergentes en serie; compatible con el middleware de verificación del lado del servidor del framework `hix` y con la verificación activa mediante `reqCap`.

- Montaje: `Captcha(dom, onSubmit, opt_li?)` devuelve una función de desmontaje. Mediante una solicitud `POST` a `CAP_PATH` (por defecto `/captcha`), obtiene el fotograma `Challenge`; al completar la selección, codifica `(Seed, Vec<(u16, u16)>)` y llama a `onSubmit(frame, signal)`: si devuelve un `Uint8Array`, recarga el desafío en el mismo lugar; si devuelve `false`, vuelve a obtener el desafío; si devuelve `true` o `undefined`, pasa al estado completado y activa `CAP_DONE`.
- Ventana emergente: `captchaOpen(onSubmit, opt_li?)` ejecuta la verificación dentro de una ventana emergente translúcida y retransmite `onSubmit`; al completarse devuelve `true`, mientras que al cerrar la ventana o recibir una interrupción externa mediante `CAP_SIGNAL` devuelve `undefined`.
- Integración: `captchaSolver(opt_li?)` devuelve `[handler, abort]`, un procesador FIFO de ventanas emergentes en serie; `captchaSolve` es la instancia por defecto y puede pasarse directamente como `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Cuando se activan varias solicitudes de verificación simultáneamente, las ventanas se muestran una a una siguiendo el orden de llegada; si una llamada en espera dentro de la cola es interrumpida por un `AbortSignal`, finaliza inmediatamente sin interrumpir la ventana actual; al interrumpir la llamada activa o cerrar la ventana, se pasa al siguiente elemento en espera.
- Codificación y decodificación: `js/codec.js` reutiliza `@i18n.site/icode` y exporta `challengeDecode` y `clickEncode`; las coordenadas se pasan directamente como un array de números.

## Constantes de opción (`[[clave, valor], ...]`)

- `CAP_PATH`: Ruta o dirección `POST` para obtener el fotograma del desafío; por defecto `/captcha`.
- `CAP_CHALLENGE`: Fotograma binario del desafío opcional precargado como `Uint8Array`; si el análisis falla, se vuelve automáticamente a `CAP_PATH`.
- `CAP_DOM`: Nodo contenedor opcional para montar la ventana emergente.
- `CAP_SIGNAL`: `AbortSignal` opcional que, al interrumpir, cierra la ventana emergente y cancela las solicitudes pendientes.
- `CAP_DONE`: Callback opcional de finalización que se activa tras mostrar el estado de éxito.
- `SOLVER_FN` / `SOLVER_ABORT`: Constantes de índice de la tupla devuelta por `captchaSolver()`.
