# Modal (admet caput, botó de tancament i tancament amb Esc)

La finestra emergent es mostra centrada i permet personalitzar el contingut de la targeta. Es pot tancar fent clic al botó circular de tancament situat a la part inferior de la targeta o fent clic sobre la superposició. En superposar diverses finestres emergents, prémer `Esc` només tanca la que es troba a la capa superior.

## Targetes incrustades

Truqueu a `boxCard(cls?)` per crear una targeta amb el mateix aspecte que les finestres emergents. Inserteu-la a la pàgina amb `$add(dom, card)`; el contingut el munta qui fa la trucada. Les targetes incrustades no tenen superposició, botó de tancament ni monitoratge del teclat, de manera que són adequades per a la previsualització de formularis.

## Finestres emergents vinculades

- [Confirm](https://webc.site/zh/ui/Confirm) espera la confirmació de l'usuari mitjançant `await Confirm(títol, descripció)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) mostra un document en Markdown mitjançant `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicialitza la gestió de comptes i, després de registrar els mètodes d'inici de sessió segons calgui, truca directament a `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) utilitza `const [, open] = init(load, submit)` i, a continuació, truca a `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) i [Search](https://webc.site/zh/ui/Search) ofereixen, respectivament, `i18nOpen` i `searchOpen`; en trucar-los, retornen una funció per tancar-los manualment.

## Esperar l'acció de l'usuari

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

`boxOpen(render, cls, signal?, dom?)` truca a `done()` per indicar aprovació i retorna `true`. La superposició, el botó de tancament, `Esc` o un senyal d'avortament fan que retorni `false`. En tancar-se, primer es desmunta el contingut, es restaura el focus original i, finalment, s'acaba l'espera.

## Gestionar finestres emergents i resultats

- `boxDialog(render, cls, dom?)` retorna `[result, close]`. Truqueu a `done(value)` per completar i retornar el resultat de negoci; si truqueu a `close()` per tancar-la, `await result` obté `false`.
- `boxScope(dialog)` retorna `[open, dismiss]`. `await open(...args)` espera el resultat. Quan es desmunta la pàgina corresponent, truqueu a `dismiss()` per tancar únicament les finestres emergents obertes en aquesta pàgina; les operacions de negoci ja enviades continuen executant-se.

## Controlar manualment el tancament

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contingut de l'avís')
  $add(card, title)
  return () => {}
})
```

## Descripció dels paràmetres

- Per defecte, s'exporta `Box(render, dom?, cls?, onClose?, closable?)`, que retorna la funció manual de tancament `close()`.
- render(card, boxClose)：munta el contingut del modal i pot retornar una clausura de neteja
- dom：contenedor de muntatge; per defecte, utilitza `$root()`
- cls：classes addicionals que s’afegeixen al node arrel `.Box` (per exemple, `Wide` per a un modal ample)
- onClose：callback de notificació després de tancar el modal
- `closable`: si es permet tancar mitjançant la superposició, el botó de tancament i `Esc`; per defecte `true`.
