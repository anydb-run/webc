# Cabeçalho com título em gradiente, centralizado e com efeito de gravação

Combinação de título principal e subtítulo centralizados no topo da página, que utiliza `background-clip: text` e uma sombra interna Crisp para criar uma textura nítida de gravação em relevo.

## Pontos-chave de integração

Após a montagem, chame `init(title, brief?)` para definir o título e o subtítulo de forma síncrona. Ao omitir o segundo parâmetro, o subtítulo é limpo. Na troca de idioma, o nó original é mantido; na destruição da página, chame `unmount()`.

## Exemplo de uso

```js
const [init, unmount] = H1(host)
init('WebC', 'Biblioteca de componentes multiplataforma minimalista')
```

## Parâmetros e valores de retorno

- `dom`: nó host de montagem
- `title`: texto do título principal
- `brief`: texto do subtítulo
- Retorna `[init, unmount]`, usado para atualizar o conteúdo e desmontar o componente.
