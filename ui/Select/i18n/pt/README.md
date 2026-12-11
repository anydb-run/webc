# Seletor suspenso de vidro líquido

Controle de seletor suspenso flutuante com efeito de vidro fosco, personalizado por função pura, que suporta atualização dinâmica do texto das opções em tempo de execução, alternância pelas teclas de direção do teclado e fechamento por clique externo.

## Exemplo de uso

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parâmetros e valores de retorno

- `dom`: nó host de montagem
- `opt_li`: lista de opções, com suporte a array de strings ou array bidimensional `[value, label]`
- `val`: valor selecionado padrão
- `onChange(val)`: callback de alteração da opção
- Retorna `{ setVal, getVal, setOpts, unmount }`: funções para definir valor, obter valor, atualizar dinamicamente as opções e desmontar/limpar recursos
