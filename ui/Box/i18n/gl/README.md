# Diálogo modal (admite cuberta, botón de peche e pechar con Esc)

Os modais amóstranse centrados e o contido da tarxeta é personalizable. Preme no botón redondo de pechar que hai debaixo da tarxeta ou na capa para pechar. Cando se superpoñen varios modais, premer `Esc` só pecha o máis superior.

## Tarxeta embebida

Chamar a `boxCard(cls?)` crea unha tarxeta que comparte a aparencia co modal. Insérase na páxina mediante `$add(dom, card)`; o contido munta o chamador. A tarxeta embebida non ten capa, botón de pechar nin escuchador de teclado, polo que é adecuada para previsualizacións de formularios.

## Modais vinculados

- [Confirm](https://webc.site/zh/ui/Confirm) agarda a confirmación do usuario mediante `await Confirm(título, descrición)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) mostra un documento Markdown mediante `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializa a xestión de contas e rexistra os métodos de inicio de sesión segundo a necesidade; despois chámase directamente a `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) emprega `const [, open] = init(load, submit)` e despois chámase a `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) e [Search](https://webc.site/zh/ui/Search) ofrecen `i18nOpen` e `searchOpen` respectivamente; tras a chamada devolven unha función de peche manual.

## Agardar a acción do usuario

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

`boxOpen(render, cls, signal?, dom?)` chamar a `done()` indica aprobación e devolve `true`. A capa, o botón de pechar, Esc ou un sinal de cancelación devolven `false`. Ao pechar, primeiro desmonta o contido, restaura o foco orixinal e despois remata a espera.

## Xestión de modais e resultados

- `boxDialog(render, cls, dom?)` devolve `[result, close]`. Chamar a `done(value)` completa e devolve o resultado de negocio; ao chamar a `close()` para pechar, `await result` obteñen `false`.
- `boxScope(dialog)` devolve `[open, dismiss]`. `await open(...args)` agarda polo resultado. Ao chamar a `dismiss()` cando a páxina asociada se desmonta, só se pechan os modais abertos nesa páxina; as operacións de negocio xa enviadas continúan executándose.

## Controlar o peche manualmente

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contido de aviso')
  $add(card, title)
  return () => {}
})
```

## Descrición dos parámetros

- A exportación predeterminada `Box(render, dom?, cls?, onClose?, closable?)` devolve a función de peche manual `close()`.
- `render(card, boxClose)`: monta o contido do diálogo e pode devolver unha closure de limpeza
- `dom`: contedor obxectivo de anclaxe, por defecto úsase `$root()`
- `cls`: nomes de clase adicionais engadidos ao nodo raíz `.Box` (p. ex., `Wide` para diálogo amplo)
- `onClose`: callback de notificación tras pechar o diálogo
- `closable`: Indica se se permite pechar mediante a máscara, o botón de peche ou a tecla `Esc`. Valor predeterminado: `true`
