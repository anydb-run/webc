# Botão de alternância de idioma e pop-up de seleção de rolagem virtual

Integre a lista de idiomas de `@i18n.site/lang` e, combinando `Box` e `Scroll`, ofereça uma experiência de troca de idioma sem recarregar a página.

Após clicar no botão, exibe-se primeiro o `Load`, em seguida carregam-se a lista de idiomas e o componente de rolagem. É possível encerrar durante a espera; caso a carga falhe, basta reintentar no próprio diálogo.

## Pontos de integração

A entrada do aplicativo personalizado importa e chama `init(lang_li, from_lang, initial)` a partir de `ui/$i18n/_.js`. `I18n(dom)` usa a lista de idiomas em tempo de execução por padrão; especificar `code_li` delimita o escopo. Ao selecionar, o componente chama primeiro `setLang(code)` e, em seguida, executa o opcional `onPick(code)` — ideal para atualizar o endereço nesse ponto.

## Exemplo de uso

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrição da interface

- Exporta por padrão `I18n(dom, code_li, pop_dom, onPick)`: monta o botão do ícone de idioma e retorna `unmount()`
- A exportação nomeada `i18nOpen(pop_dom, code_li, onPick, onClose)` abre diretamente a janela de seleção de idioma e retorna a função de encerramento. Exemplo: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
