# Botão de alternância de idioma e pop-up de seleção de rolagem virtual

Integre a lista de idiomas de `@i18n.site/lang` e, combinando `Box` e `Scroll`, ofereça uma experiência de troca de idioma sem recarregar a página.

## Exemplo de uso

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrição da interface

- Exporta por padrão `I18n(dom, code_li, pop_dom, onPick)`: monta o botão do ícone de idioma e retorna `unmount()`
- Exporta nomeadamente `i18nOpen(pop_dom, code_li, onPick, onClose)`: abre diretamente a janela de seleção de idioma
