# Contêiner de exibição de código em tons claros com cópia em um clique

Blocos de código e caixas de comando de linha única com tons claros, leve gradiente e efeito de vidro, com botão de cópia integrado usando o ícone `Copy`.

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
