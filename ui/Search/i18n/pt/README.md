# Componente de busca do painel de comandos global

Botão de busca circular com efeito de vidro fosco, acompanhado de um painel de filtros em pop-up, com suporte aos atalhos `/` e `Cmd+K`, atualização automática sem recarregar a fonte de dados de busca ao trocar o idioma, seleção pelas setas do teclado e layout adaptativo ao teclado virtual em dispositivos móveis.

## Exemplo de uso

```js
// Método 1: passe um carregador de lista como (lang) => para atualizar os dados automaticamente sem recarregar ao trocar o idioma
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Método 2: em conjunto com $i18n, envie ativamente a função de carregamento mais recente (entra em vigor instantaneamente enquanto o painel estiver ativado)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parâmetros e exportação

- Exporta por padrão `Search(dom, source, pop_dom, onPick)`: monta o botão de busca e os atalhos globais, retornando `[setList, unmount]`; `setList(nextSource)` também aceita uma função de carregamento
- Exporta por nome `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: abre diretamente o painel de busca e retorna a função de fechamento
- `source(lang)`: função de carregamento que retorna uma lista `[name, brief, href?]` ou uma Promise; é chamada automaticamente novamente ao mudar de idioma
