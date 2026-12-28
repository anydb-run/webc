# Cartões e listas de vidro fosco contínuos

Cartões de links/ações com textura de vidro translúcido e listas em grade adaptáveis; ao passar o mouse, uma seta fina aparece à direita e o estado ativo é destacado.

## Pontos-chave de integração

Chame `Card(dom)` para montar e, em seguida, use `init(item_li, index?)` para exibir um link comum, com o navegador responsável pela redireção. Ao passar `onPick(item, index)`, o clique primeiro alterna o item selecionado e, em seguida, envia o item original e seu índice para o callback, permitindo que a aplicação trate a navegação. Use `setActive(-1)` para remover o destaque e, ao sair da página, chame `unmount()`.

## Exemplo de uso

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Componente de cópia com um clique', '/Copy']], 0)
```

## Parâmetros e exportações

- `Card(dom, onPick?)` retorna `[init, setActive, unmount]`. Cada item é um array no formato `[name, brief, href?]`. Quando `init` é chamado sem um índice, a posição selecionada ainda válida é mantida.
- Exportação nomeada `cardOne(dom, name, brief, href, onTap)`: monta um único cartão e retorna `unmount()`
- `.Card > .Name` utiliza layout flexível horizontal com quebra de linhas, para exibir etiquetas de estado lado a lado junto ao título
- `.Card.Draft`: variante do estado de rascunho, com borda fina tracejada em âmbar e fundo de vidro claro e quente, para distinguir itens não publicados no modo de desenvolvimento
