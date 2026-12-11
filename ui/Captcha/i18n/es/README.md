# Captcha de selección binaria multironda

Componente de captcha de selección basado en un protocolo de tramas binarias sin dependencias, compatible con cambio de idioma en tiempo real y configuración de direcciones de interfaz de generación y verificación; la validación de clics se gestiona íntegramente en el backend.

- Montaje: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` devuelve una función de desmontaje
- Ventana emergente: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` realiza la verificación en una ventana emergente translúcida y devuelve el token de acceso binario `Uint8Array` proporcionado por el backend
- Módulo de decodificación del protocolo ubicado en el directorio `js/`, devuelve un array de posiciones y no realiza asignaciones dinámicas de objetos

## Parámetros

- `dom`: nodo del contenedor de montaje
- `create_url`: dirección de la interfaz `GET` para obtener la trama de desafío binaria (obligatorio)
- `verify_url`: dirección de la interfaz `POST` para enviar las coordenadas de clic binarias (obligatorio)
- `browser_id`: identificador de vinculación del navegador `string | Uint8Array` (obligatorio, no se genera por defecto)
- `fetch_bin`: solicitador binario (obligatorio), con la firma `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: callback de validación exitosa, recibe el token de acceso devuelto por el backend `Uint8Array`
