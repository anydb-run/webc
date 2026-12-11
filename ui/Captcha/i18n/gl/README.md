# Captcha de selección binaria de varias roldas

Componente de captcha de selección baseado nun protocolo de tramas binarias sen dependencias, compatible co cambio multilingüe en tempo real, a xeración de configuracións e a validación de enderezos de interface; a verificación dos clics realízase integramente no backend.

- Montaxe: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` retorna unha función de desmontaxe
- Ventá emerxente: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` verifica nunha ventá emerxente de vidro e obtén o token de paso binario retornado polo backend, `Uint8Array`
- O módulo de descodificación do protocolo atópase no directorio `js/` e retorna un array de posicións, sen asignación dinámica de obxectos

## Parámetros

- `dom`: nodo do contenedor de montaxe
- `create_url`: enderezo da interface `GET` para obter a trama de desafío binaria (obrigatorio)
- `verify_url`: enderezo da interface `POST` para enviar as coordenadas de clic binarias (obrigatorio)
- `browser_id`: identificador asociado ao navegador, `string | Uint8Array` (obrigatorio; non se xera por defecto)
- `fetch_bin`: solicitador binario (obrigatorio), cunha sinatura `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: función de chamada ao completar a verificación con éxito, que recibe o token de paso retornado polo backend, `Uint8Array`
