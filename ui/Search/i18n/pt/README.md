# Componente de busca do painel de comandos global

Botão de busca circular com efeito de vidro fosco, acompanhado de um painel de filtros em pop-up, com suporte aos atalhos `/` e `Cmd+K`, atualização automática sem recarregar a fonte de dados de busca ao trocar o idioma, seleção pelas setas do teclado e layout adaptativo ao teclado virtual em dispositivos móveis.

## Pontos de integração

Abra o painel para digitar. O componente carrega simultaneamente o módulo da lista de busca e os dados; durante o carregamento exibe `Load`, e em caso de falha é possível tentar novamente. Ao selecionar um resultado, `onPick(item)` recebe o item completo, e é a aplicação que decide como navegar. Se quiser abrir o painel apenas uma vez, chame `searchOpen` e salve a função de fechamento que ele retorna.

## Exemplo de uso

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Se os dados vierem do dicionário do componente, a inicialização pode ser feita diretamente no callback do dicionário. Quando o idioma muda, chame `init` novamente; o painel já aberto atualizará os resultados com a nova lista, preservando o termo de busca.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Ao fechar a página, chame primeiro `un_i18n()` para cancelar a assinatura externa e, em seguida, `unmount()` para fechar o painel e liberar o atalho de teclado.

## Parâmetros e exportação

- Chame `Search(dom, pop_dom, onPick?)` para montar o botão de busca e o atalho de teclado; retorna `[init, unmount]`. Use `init(sourceGet)` para definir ou substituir a função de carregamento.
- Exportação nomeada `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: exibe diretamente o painel de busca e retorna a função de fechamento
- `sourceGet(lang, signal)` recebe o código de idioma e um sinal de cancelamento opcional, retornando um array de itens ou uma Promise que resolve para esse array. Cada item é `[name, brief, href?]`, correspondendo a nome, resumo e link opcional. Na ausência de resultados, retorna `[]`. Ao alternar o idioma, trocar a fonte de dados ou fechar o painel, o sinal anterior é abortado; resultados tardios não substituem a nova lista.
- `onPick(item)` recebe o item completo selecionado e não exige valor de retorno. O componente fecha o painel imediatamente após a chamada.
