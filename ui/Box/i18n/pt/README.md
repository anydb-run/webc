# Caixa de diálogo modal (suporte a sobreposição, botão de fechamento e fechamento com Esc)

A janela pop-up é exibida centralizada, com conteúdo do cartão personalizável. Toque no botão circular de fechamento abaixo do cartão ou na sobreposição para fechá-la. Ao empilhar várias janelas pop-up, pressionar `Esc` fecha apenas a camada superior.

## Cartão incorporado

Chame `boxCard(cls?)` para criar um cartão que compartilha a aparência da janela pop-up. Use `$add(dom, card)` para inseri-lo na página; o conteúdo é montado pelo chamador. Cartões incorporados não possuem sobreposição, botão de fechamento nem monitoramento de teclado, sendo adequados para pré-visualização de formulários.

## Janela pop-up vinculada

- [Confirm](https://webc.site/zh/ui/Confirm) aguarda a confirmação do usuário por meio de `await Confirm(título, descrição)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) exibe um documento Markdown por meio de `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializa o gerenciamento de contas e, após registrar os métodos de login conforme necessário, chama diretamente `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) usa `const [, open] = init(load, submit)` e, em seguida, chama `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) e [Search](https://webc.site/zh/ui/Search) fornecem, respectivamente, `i18nOpen` e `searchOpen`; após a chamada, retornam uma função de fechamento manual.

## Aguardando a ação do usuário

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Confirmar'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` chama `done()` para indicar aprovação, retornando `true`. A sobreposição, o botão de fechamento, a tecla Esc ou o sinal de interrupção retornam `false`. Ao fechar, primeiro desmonta o conteúdo, restaura o foco original e, em seguida, encerra a espera.

## Gerenciando janelas pop-up e resultados

- `boxDialog(render, cls, dom?)` retorna `[result, close]`. Chamar `done(value)` conclui e retorna o resultado de negócio; ao chamar `close()` para fechar, `await result` resulta em `false`.
- `boxScope(dialog)` retorna `[open, dismiss]`. `await open(...args)` aguarda o resultado. Ao desmontar a página correspondente, chame `dismiss()` para fechar apenas as janelas pop-up abertas naquela página; as operações de negócio já enviadas continuam a ser executadas.

## Controlando o fechamento manualmente

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Conteúdo do aviso')
  $add(card, title)
  return () => {}
})
```

## Descrição dos parâmetros

- A exportação padrão é `Box(render, dom?, cls?, onClose?, closable?)`, que retorna a função de fechamento manual `close()`.
- `render(card, boxClose)`: anexa o conteúdo da caixa de diálogo e pode retornar uma closure de limpeza
- `dom`: contêiner de destino para anexação, por padrão usa `$root()`
- `cls`: classes adicionais ao nó raiz `.Box` (ex.: `Wide` para caixa de diálogo larga)
- `onClose`: callback de notificação após o fechamento da caixa de diálogo
- `closable`: se permite fechamento por clique no overlay, botão de fechar e `Esc`, padrão `true`
