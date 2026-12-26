# Ler Markdown em um pop-up

Execute `webc add BoxMd` para exibir termos de uso, documentação de ajuda e páginas de instruções. Ao chamar, passe o endereço do arquivo Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reutiliza o [Box](https://webc.site/zh/ui/Box) e o [Md](https://webc.site/zh/ui/Md). Por padrão, é montado no nó raiz da página; ao fechar, o foco original é restaurado, e `await BoxMd(url)` retorna `false`. O pop-up destina-se apenas à leitura; fechá-lo não envia nenhum registro de aceitação.

- O componente usa uma requisição `GET` para o endereço do documento e, em caso de sucesso, o servidor devolve diretamente o texto Markdown. O componente lê o corpo com `Response.text()`; em caso de falha de rede ou resposta que não seja 2xx, um botão de nova tentativa é exibido.
- `$LANG` no endereço é substituído pelo idioma atual, como em `/legal/zh/terms.md`. Ao mudar o idioma dentro do pop-up, o conteúdo é recarregado e a requisição anterior é interrompida.
- O título de nível 1 na primeira linha do documento é exibido acima do corpo do texto. Links relativos e imagens usam o diretório do documento como base.
- O pop-up ocupa no máximo 76% da altura da viewport, e a área de rolagem do conteúdo, no máximo 68%. Documentos curtos se ajustam ao conteúdo; documentos longos são rolados por meio da barra de rolagem virtual do [Scroll](https://webc.site/zh/ui/Scroll), com suporte a arrasto, roda de rolagem e toque.
- Ao abrir o pop-up, o [Load](https://webc.site/zh/ui/Load) é exibido imediatamente, enquanto o documento é solicitado e os componentes de renderização e rolagem são carregados conforme necessário. Em caso de falha no carregamento, é possível tentar novamente. Pressionar `Esc` fecha apenas o pop-up mais recente. Para fechamento manual, use a exportação nomeada `mdDialog(url, dom?)`, que retorna `[result, close]`. Chame `close()` para fechar o pop-up e use `await result` para aguardar sua conclusão.
