# Captcha de selección binaria de varias roldas

Componente de verificación por selección baseado no protocolo de codificación binaria `@i18n.site/icode`, con obtención integrada de desafíos mediante `POST /captcha`, actualización no mesmo lugar ante fallos, cambio de idioma en tempo real e cola FIFO serial de ventás emerxentes; compatible co middleware de verificación do lado do servidor do framework `hix` e coa verificación activa mediante `reqCap`.

- Montaxe: `Captcha(dom, onSubmit, opt_li?)` devolve unha función de desmontaxe. Mediante unha solicitude `POST` a `CAP_PATH` (por defecto `/captcha`), obtense o fotograma `Challenge`; ao completar a selección, codifícase `(Seed, Vec<(u16, u16)>)` e chámase a `onSubmit(frame, signal)`: se devolve `Uint8Array`, actualízase o desafío no mesmo lugar; se devolve `false`, vólvese obter o desafío; se devolve `true` ou `undefined`, accédese ao estado de finalización e desencadease `CAP_DONE`
- Ventá emerxente: `captchaOpen(onSubmit, opt_li?)` executa a verificación nunha ventá emerxente de vidro e transmite `onSubmit`; ao completar devolve `true`, ao pechar a ventá ou ao recibir `CAP_SIGNAL` externo que a interrompe devolve `undefined`
- Integración: `captchaSolver(opt_li?)` devolve `[handler, abort]`, un procesador FIFO serial de ventás emerxentes; `captchaSolve` é a instancia por defecto e pode pasarse directamente mediante `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Cando se activan varias solicitudes de verificación de forma concurrente, as ventás ábrense unha tras outra segundo a orde de chegada; se unha chamada en espera na cola é interrompida por `AbortSignal`, finaliza de inmediato sen interromper a ventá activa; interromper a chamada activa ou pechar a ventá fai pasar ao seguinte elemento en espera
- Codificación e decodificación: `js/codec.js` reutiliza `@i18n.site/icode` e exporta `challengeDecode` e `clickEncode`; as coordenadas pásanse directamente como un array de números

## Constantes de opción (`[[clave, valor], ...]`)

- `CAP_PATH`: ruta ou dirección `POST` para obter o fotograma do desafío; por defecto, `/captcha`
- `CAP_CHALLENGE`: fotograma binario do desafío opcional pre-cargado como `Uint8Array`; se a análise falla, vólvese automaticamente a `CAP_PATH`
- `CAP_DOM`: nodo opcional do contenedor no que se monta a ventá emerxente
- `CAP_SIGNAL`: `AbortSignal` opcional que, ao interromper, pecha a ventá emerxente e cancela as solicitudes pendentes
- `CAP_DONE`: función de chamada opcional ao finalizar, que se desencadea despois de rematar a visualización do estado de éxito
- `SOLVER_FN` / `SOLVER_ABORT`: constantes de índice da tupla devolta por `captchaSolver()`
