# Componente de busca do painel de comandos global

Botão de busca circular com efeito de vidro fosco, acompanhado por um painel de filtro pop-up. Suporta os atalhos `/` e `Cmd+K`, seleção com as teclas de seta para cima/baixo do teclado e layout adaptativo para o teclado virtual em dispositivos móveis.

## Exemplo de uso

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Copiar componente com um clique', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parâmetros e exportação

- Exportação padrão `Search(dom, listGet, pop_dom, onPick)`: monta o botão de busca e o atalho global, retornando `unmount()`
- Exportação nomeada `searchOpen(pop_dom, listGet, onPick, onClose)`: abre diretamente o painel de busca e retorna a função de fechamento
- `listGet`: suporta um array ou uma função síncrona/assíncrona que retorna uma lista no formato `[name, brief, href?]`
