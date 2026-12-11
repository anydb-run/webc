# Cabeçalho com título em gradiente, centralizado e com efeito de gravação

Combinação de título principal e subtítulo centralizados no topo da página, que utiliza `background-clip: text` e uma sombra interna Crisp para criar uma textura nítida de gravação em relevo.

## Exemplo de uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de componentes multiplataforma minimalista')
```

## Parâmetros e valores de retorno

- `dom`: nó host de montagem
- `title`: texto do título principal
- `brief`: texto do subtítulo
- Retorna `[setTitle, setBrief, unmount]`: funções de atualização do título, atualização da introdução e limpeza na desmontagem
