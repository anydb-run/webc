# Contêiner de exibição de código em tons claros com cópia em um clique

Blocos de código e caixas de comando de linha única com tons claros, leve gradiente e efeito de vidro, com botão de cópia integrado usando o ícone `Copy`.

## Pontos-chave de integração

Para exibir apenas um trecho de texto, use `Code(dom, text)`. A identificação do idioma e os modos inline podem ser omitidos. Quando o comando mudar, chame diretamente `setText(next)`; o botão de copiar lerá o conteúdo atualizado. Ao remover o bloco de código, chame `unmount()` para limpar também a interação de cópia.

## Exemplo de uso

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parâmetros e valores de retorno

- `dom`: nó host de montagem
- `text`: string de código inicial, que será atualizada in loco posteriormente por meio de `setText(text)`
- `lang`: identificador de idioma opcional
- `inline`: se ativa o modo de comando compacto de linha única, padrão `false`
- Retorna `[setText, unmount]`: função de atualização de conteúdo e função de limpeza para desmontagem
- Se já houver um nó de código, use a exportação nomeada `codeCopy(root, code)` para adicionar um botão de copiar ao contêiner. Chamar a função de limpeza retornada remove o botão, mantendo o código original.
