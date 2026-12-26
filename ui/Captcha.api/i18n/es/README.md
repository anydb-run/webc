---
publish: false
---

# Interfaz binaria del captcha de vuelo

Ejecute `bun run captcha` en el directorio raíz de WebC para iniciar el servicio local de Bun. La demostración y el servidor comparten el mismo Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- La obtención del captcha se realiza con POST a `/captcha`. La respuesta contiene, en orden: un ID de captcha de 16 bytes, una longitud SVG de 2 bytes, el SVG y 4333 bytes de datos de juego. Estos datos constan de una semilla de movimiento de 8 bytes, una orientación inicial de 5 bytes y 4320 bytes de datos de partículas entrelazados. Cada OVNI tiene 288 partículas, cada una codificada en tres bytes para posición tridimensional y brillo. El servidor reproduce la crucera, los impactos sostenidos y los saltos según la semilla almacenada en el billete; el cliente no debe enviar eventos de posición ni de teletransportación.
- La verificación envía a `/captcha/verify` el ID de captcha, 2 bytes de recuento de operaciones, 4 bytes de descriptor de trayectoria, operaciones por cuadro y la trayectoria. Fijo: 20 pasos por segundo; máx. 500 pasos y 63 puntos de trayectoria. 22 bytes de cabecera más operaciones y trayectoria; el paquete completo no supera los 837 bytes. El cliente envía un cuerpo binario sin comprimir, con `Content-Length` obligatorio. El bit más significativo de cada operación indica disparo; los 7 bits restantes indican la posición del deslizador.
- Los enteros multibyte usan little-endian; el tipo de mensaje es `application/octet-stream`. Si se admite gzip, la respuesta se comprime. Verificación exitosa: 204; fallo: 422. Ninguno incluye cuerpo de respuesta. El cliente solo vuelve a solicitar el captcha tras hacer clic en reintentar. Cada billete se verifica una única vez.
- El servicio Bun establece `maxRequestBodySize` en 837. La ruta de verificación rechaza solicitudes sin longitud (411), solicitudes excesivamente largas (413) y solicitudes con codificación de contenido (415). Wasm comprueba el número de pasos, la duración y la longitud total antes de la reproducción.
- El servidor puede leer `{ id, commands, trace, passed }` mediante el callback opcional `onTrace`. La demostración almacena los tickets en el proceso, sin integrarlos en las sesiones de negocio.
