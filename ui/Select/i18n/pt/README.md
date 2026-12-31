# Seletor suspenso de vidro líquido

Controle de seletor suspenso flutuante com efeito de vidro fosco, personalizado por função pura, que suporta atualização dinâmica do texto das opções em tempo de execução, alternância pelas teclas de direção do teclado e fechamento por clique externo.

## Pontos-chave de integração

Use `[value, label, meta?]` para representar um item. Após a seleção do usuário, `onChange(value)` é acionado. A chamada `setVal(value)` atualiza silenciosamente por padrão; para notificação síncrona, passe `setVal(value, true)`. `init(opt_li, val?)` atualiza as opções e o valor selecionado de forma síncrona; se o valor for omitido, a seleção ainda válida é mantida, caso contrário, o primeiro item é selecionado. Ao desmontar, chame `unmount()`.

## Exemplo de uso

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parâmetros e valores de retorno

- `dom`: nó host de montagem
- `opt_li`: lista de tuplas de opções `[[value, label, meta?], ...]`, em que `meta` é o texto auxiliar com ênfase atenuada à direita, como o nº de capítulos, em dígitos de largura fixa
- `val`: valor selecionado padrão
- os nós de opção trazem `data-val` (valor), `.OptTxt` (rótulo) e a opcional `.OptMeta` (texto auxiliar), facilitando a reidratação pela DOM após clonagem
- `onChange(val)`: callback de alteração da opção
- `Select(dom, onChange?)` retorna `{ init, setVal, getVal, unmount }`. `getVal()` lê o valor atual; `init` não aciona `onChange`.
