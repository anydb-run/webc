# Configuración das solicitudes do sitio

Cando só se envían solicitudes HTTP, executa `webc add net` e configura o sitio con `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` só acepta cadeas de URL HTTP ou HTTPS completas. Cada solicitude só debe recibir unha ruta que comeza por `/`, por exemplo `apiUrl('/user')`. Se se chama sen configurar unha URL, xerarase un erro.
- `setFetch(fn)` inxecta unha función de transferencia personalizada `(url, init) => Promise<Response>`. `langFetch` engade o encabezado de idioma antes de enviar.
- A función de retroalimentación de `setOnError(fn)` recibe a dirección da solicitude HTTP e o código de estado ou o obxecto de erro. Non é necesario devolver ningún valor. A interrupción activa non activa a función de retroalimentación de erros.

## Valores de retorno das interfaces HTTP

`apiUrl(path)` devuelve a URL completa concatenada. Todas as funcións de solicitude seguintes aceptan `(path, init?)` e, de maneira predeterminada, inclúen as credenciais e o encabezado de idioma actual. Usa `await` para ler o resultado.

- `fReq` devuelve o `Response` orixinal, polo que se poden ler os encabezados ou o fluxo da resposta.
- `fTxt` devuelve a cadea de texto principal; se o corpo está baleiro, devuelve unha cadea baleira.
- `fJson` devuelve o valor JSON analizado; se o corpo está baleiro, devuelve `undefined`, e se o formato é incorrecto, lanza unha excepción de análise.
- `fBin` devuelve un `Uint8Array`, axeitado para ler datos binarios como códigos de verificación.
- `fRaw` devuelve `[status, bytes]`, é dicir, o código de estado numérico e un `Uint8Array`. Omite a comprobación unificada de estados HTTP e a función de retroalimentación de erros; as anomalías de rede lanzan directamente unha excepción.

As catro primeiras funcións comparten o tratamento de erros de `fReq`. Cando falla unha solicitude de rede, lanza o erro orixinal. Cando o estado HTTP é 2xx, 0, 301 ou 304, devolve a resposta; noutros estados activa a función de retroalimentación de erros e lanza o `Response` orixinal.
