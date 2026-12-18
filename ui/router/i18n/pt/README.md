# Roteador incremental JSON para cliente baseado em protocolo de array puro

Intercepta links internos do mesmo domínio, permitindo a troca de páginas sem recarregar através do carregamento de dados em array puro. Suporta cancelamento concorrente, cache em memória, pré-busca ao passar o mouse, memorização da posição de rolagem, troca no local para erros 404 e ganchos de progresso de carregamento.

## Exemplo de uso

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Parâmetros e exportações

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializa o roteador e retorna `[go, curState, cacheClear, unmount]`
- Configurações opcionais: `main` (contêiner principal ou seletor, padrão `main.SiteMain`), `skip_li` (ignorar prefixos), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Códigos de estado: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Índices da tupla de rota: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Índices da tupla de retorno: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
