# Seletor suspenso nativo e leve

Controle suspenso leve que sobrepõe um `select` nativo transparente a uma etiqueta com textura de vidro neutra, mantendo a experiência nativa de pop-up em desktop e dispositivos móveis.

## Exemplo de uso

```js
const [setVal, getVal, unmount] = Select(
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
- Retorna `[setVal, getVal, unmount]`: funções de definir valor, obter valor e limpeza de desmontagem
