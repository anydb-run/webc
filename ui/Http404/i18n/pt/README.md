# Componente da página de erro 404

Componente interativo com aviso 404 centralizado e um pequeno fantasma de vidro líquido, incluindo acompanhamento ocular, disparo de laser de raiva e um easter egg de renascimento por explosão ao clicar. Suporta a troca imediata do endereço de destino e do idioma por meio de `setHref` e `$i18n`.

## Pontos-chave de integração

Para sites estáticos, basta passar o endereço da página inicial. Quando uma aplicação de página única precisar assumir o controle da operação de retorno, forneça `onHome(href, event)`. Após mudar de idioma, chame `setHref(next)`; a função de retorno receberá o novo endereço. Ao sair da página de erro, chame `unmount()`.

## Exemplo de uso

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parâmetros e valores de retorno

- `dom`: elemento do contêiner de destino para montagem
- `home_href`: endereço do link para a página inicial, padrão `'/'`
- `onHome(href, event)`: callback opcional para interceptar cliques no botão de retorno (comummente usado para navegação com PJAX)
- Valor de retorno `[setHref, unmount]`: `setHref(next_href)` atualiza o link do botão de retorno, `unmount()` limpa o loop de animação, as camadas de laser/canvas e destrói o componente
