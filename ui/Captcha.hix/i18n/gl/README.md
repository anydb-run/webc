# Integrar código de verificación nas solicitudes de hix

O backend en Rust de [hix](https://crates.io/crates/hix) utiliza [hix_captcha](https://crates.io/crates/hix_captcha) para xestionar as solicitudes de código de verificación, e [captcha_verify](https://crates.io/crates/captcha_verify) para xerar e comprobar as preguntas. No frontend, executar `webc add Captcha.hix` instala simultaneamente o compoñente de verificación e as dependencias de rede.

## Demostración local

No directorio `demo` do repositorio de Hix, executa `./build.sh` e, a continuación, `PORT=18762 ./target/debug/hix_demo`. A demostración interactiva desta páxina obtén preguntas reais mediante `POST /captcha` e mostra as dimensións da imaxe e o tamaño en WebP. Cando se completan todos os puntos, chámase a `todo.verify` para que Rust realice a comprobación. Se a resposta é incorrecta, recíbese unha nova pregunta, mentres que os datos das tarefas pendentes permanecen intactos.

Se só queres probalo no navegador, abre a demostración sen conexión de [Captcha](https://webc.site/zh/ui/Captcha).

## Configuración predeterminada para todo o sitio

Despois de executar `webc add api`, chama a [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` xa está vinculado á xanela emerxente de verificación. Este ficheiro só se encarga de configurar a función para obter as preguntas; a resposta devólvese ao RPC orixinal a través do adaptador.

As solicitudes que requiren verificación enránzanse por orde. A xanela emerxente e o compoñente de verificación só se abren cando lle toca á solicitude actual, e durante ese proceso móstrase `Load`. Se se cancela a solicitude ou se pecha a sesión do sitio, non se monta ningún código de verificación caducado.

## Habilitar a verificación por separado

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personalizar a obtención de preguntas

Edita `ui/Captcha.hix/default.js`. `init(fetchChallenge)` rexistra a función para obter as preguntas e devolve unha función de desvinculación. A función predeterminada `load(signal)` recibe un `AbortSignal` e devolve un `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Selección por puntos luminosos

De maneira predeterminada, cada pregunta dispón dunha soa rolda. O compoñente transmite directamente ao navegador o WebP animado devolto polo servidor, que mostra por orde tres iconas de pista. Cando o usuario completa a selección, o adaptador codifica como resposta o identificador da pregunta e as coordenadas da imaxe orixinal, e reintentar a chamada actual. Ao cambiar de pregunta, libéranse os enderezos temporais da animación e das imaxes de pista anteriores.

## Resultados da obtención e do envío

- O corpo da resposta de `POST /captcha` é a pregunta en binario de hix. O adaptador descódifícao como `[seed, round_li, width, height]` e entrégao a [Captcha](https://webc.site/zh/ui/Captcha). Se a solicitude falla, lánzase un erro.
- `send(answer)` reintentar o RPC orixinal coa resposta codificada. Se volve aparecer un código de verificación, devólvense os bytes da pregunta; un vector de bytes baleiro indica que é necesario obter unha nova pregunta. Devolver `true` indica que o fluxo de verificación rematou; o resultado ou erro de negocio do RPC orixinal segue sendo recibido polo chamador orixinal.
- Cando o primeiro fotograma dunha solicitude normal ou en fluxo recibe `STATE_CAPTCHA`, ábrese automaticamente a xanela emerxente. Se xa hai unha pregunta, móstrase directamente; só se solicita `POST https://api.example.com/v1/captcha` cando falta unha pregunta ou se preme en actualizar.
- O cliente reintentar pola súa conta a chamada orixinal e escribe a resposta en `extra_li` do corpo da solicitude, co tipo `EXTRA_CAPTCHA_ANSWER`. A resposta úsase directamente en binario, mentres que as demais extensións permanecen sen cambios. Se a resposta é incorrecta, cámbiase a pregunta na mesma xanela emerxente. Cando é necesario verificar antes de enviar a solicitude de negocio, chámase a `reqCap` ou `streamCap`.
- As distintas solicitudes abren as xanelas emerxentes por orde e cada unha envía a súa propia resposta. Ao pechar unha xanela emerxente, a solicitude correspondente remata con `AbortError`. Antes de cambiar de sitio, chama a `unset()` para pechar a xanela emerxente, cancelar a cola e desvincular a configuración.
