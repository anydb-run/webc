# Configuración das solicitudes do sitio

Executa `webc add net` para instalar o compoñente e usa `init(url)` para configurar o enderezo de petición do sitio.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` acepta unha cadea de enderezo HTTP ou HTTPS completo. A ruta da petición comeza por unha única `/`, por exemplo `apiUrl('/user')`. Se non se configurou o enderezo, a chamada producirá un erro.
- `setFetch(fn)` inxecciona a función de transmisión `(url, init) => Promise<Response>`. `langFetch` engade a cabecera de lingua antes de enviar.
- O callback de `setOnError(fn)` recibe o enderezo da petición e o código de estado ou o obxecto de erro. A cancelación voluntaria non dispara o callback de erro.
- Ao saír do sitio, chama a `offError()` para desrexistrar o callback e a `unset()` para desvincular o enderezo.

## Valores de retorno das interfaces HTTP

`apiUrl(path)` devuelve a URL completa concatenada. Todas as funcións de solicitude seguintes aceptan `(path, init?)` e, de maneira predeterminada, inclúen as credenciais e o encabezado de idioma actual. Usa `await` para ler o resultado.

- `fReq` devuelve o `Response` orixinal, polo que se poden ler os encabezados ou o fluxo da resposta.
- `fTxt` devuelve a cadea de texto principal; se o corpo está baleiro, devuelve unha cadea baleira.
- `fJson` devuelve o valor JSON analizado; se o corpo está baleiro, devuelve `undefined`, e se o formato é incorrecto, lanza unha excepción de análise.
- `fBin` devuelve un `Uint8Array`, axeitado para ler datos binarios como códigos de verificación.
- `fRaw` devuelve `[status, bytes]`, é dicir, o código de estado numérico e un `Uint8Array`. Omite a comprobación unificada de estados HTTP e a función de retroalimentación de erros; as anomalías de rede lanzan directamente unha excepción.

As catro primeiras funcións comparten o tratamento de erros de `fReq`. Cando falla unha solicitude de rede, lanza o erro orixinal. Cando o estado HTTP é 2xx, 0, 301 ou 304, devolve a resposta; noutros estados activa a función de retroalimentación de erros e lanza o `Response` orixinal.
