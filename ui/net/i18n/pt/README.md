# Configuração de requisições do site

Quando apenas requisições HTTP são enviadas, execute `webc add net` e configure o site com `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` aceita apenas strings de URL completas com HTTP ou HTTPS. Cada requisição passa apenas um caminho que começa com `/`, por exemplo, `apiUrl('/user')`. Chamar sem uma URL configurada resultará em erro.
- `setFetch(fn)` injeta uma função de transporte personalizada `(url, init) => Promise<Response>`. `langFetch` adiciona o cabeçalho de idioma antes do envio.
- O callback de `setOnError(fn)` recebe o endereço da requisição HTTP e o código de status ou o objeto de erro. Não é necessário retornar um valor. Interrupções intencionais não acionam o callback de erro.

## Valores de retorno da interface HTTP

`apiUrl(path)` retorna a string de URL completa concatenada. Todas as funções de requisição a seguir aceitam `(path, init?)` e, por padrão, incluem credenciais e o cabeçalho de idioma atual. Use `await` para ler o resultado.

- `fReq` retorna o `Response` original, permitindo ler cabeçalhos de resposta ou o fluxo.
- `fTxt` retorna a string do corpo da resposta; se o corpo estiver vazio, retorna uma string vazia.
- `fJson` retorna o valor JSON analisado; se o corpo estiver vazio, retorna `undefined`. Erros de formatação lançam uma exceção de análise.
- `fBin` retorna um `Uint8Array`, adequado para ler dados binários, como CAPTCHAs.
- `fRaw` retorna `[status, bytes]`, correspondendo ao código de status numérico e a um `Uint8Array`. Ele ignora a verificação unificada de status HTTP e o callback de erro; exceções de rede são lançadas diretamente.

As quatro primeiras funções compartilham o tratamento de erros de `fReq`. Falhas na requisição de rede lançam o erro original. Respostas com status HTTP 2xx, 0, 301 ou 304 são retornadas; outros códigos acionam o callback de erro e lançam o `Response` original.
