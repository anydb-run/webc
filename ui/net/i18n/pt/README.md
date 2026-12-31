# Configuração de requisições do site

Execute `webc add net` para instalar o componente e use `init(url)` para configurar o endereço de requisição do site.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` aceita uma string de URL HTTP ou HTTPS completa. Os caminhos de requisição começam com uma única `/`, por exemplo `apiUrl('/user')`. Chamar sem um URL configurado resulta em erro.
- `setFetch(fn)` injeta a função de transporte `(url, init) => Promise<Response>`. `langFetch` adiciona o cabeçalho de idioma antes do envio.
- O callback de `setOnError(fn)` recebe o endereço da requisição e o código de status ou o objeto de erro. A interrupção ativa não aciona o callback de erro.
- Ao sair do site, chame `offError()` para desregistrar o callback e chame `unset()` para desvincular o URL.

## Valores de retorno da interface HTTP

`apiUrl(path)` retorna a string de URL completa concatenada. Todas as funções de requisição a seguir aceitam `(path, init?)` e, por padrão, incluem credenciais e o cabeçalho de idioma atual. Use `await` para ler o resultado.

- `fReq` retorna o `Response` original, permitindo ler cabeçalhos de resposta ou o fluxo.
- `fTxt` retorna a string do corpo da resposta; se o corpo estiver vazio, retorna uma string vazia.
- `fJson` retorna o valor JSON analisado; se o corpo estiver vazio, retorna `undefined`. Erros de formatação lançam uma exceção de análise.
- `fBin` retorna um `Uint8Array`, adequado para ler dados binários, como CAPTCHAs.
- `fRaw` retorna `[status, bytes]`, correspondendo ao código de status numérico e a um `Uint8Array`. Ele ignora a verificação unificada de status HTTP e o callback de erro; exceções de rede são lançadas diretamente.

As quatro primeiras funções compartilham o tratamento de erros de `fReq`. Falhas na requisição de rede lançam o erro original. Respostas com status HTTP 2xx, 0, 301 ou 304 são retornadas; outros códigos acionam o callback de erro e lançam o `Response` original.
