# Seletor suspenso de vidro líquido

Controle de seletor suspenso flutuante com efeito de vidro fosco, personalizado por função pura, que suporta atualização dinâmica do texto das opções em tempo de execução, alternância pelas teclas de direção do teclado e fechamento por clique externo.

## Exemplo de uso

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parâmetros e valores de retorno

- `dom`: nó host de montagem
- `opt_li`: lista de tuplas de opções `[[value, label, meta?], ...]`, em que `meta` é o texto auxiliar com ênfase atenuada à direita, como o nº de capítulos, em dígitos de largura fixa
- `val`: valor selecionado padrão
- os nós de opção trazem `data-val` (valor), `.OptTxt` (rótulo) e a opcional `.OptMeta` (texto auxiliar), facilitando a reidratação pela DOM após clonagem
- `onChange(val)`: callback de alteração da opção
- Retorna `{ setVal, getVal, setOpts, unmount }`: funções para definir valor, obter valor, atualizar dinamicamente as opções e desmontar/limpar recursos
