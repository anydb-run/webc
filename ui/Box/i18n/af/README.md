# Modale pop-upvenster (ondersteun dekmantel, sluitknop en sluit met Esc)

Die pop-up word sentraal vertoon; die kaartinhoud kan aangepas word. Klik op die ronde sluitknoppie onder die kaart of op die oorkoms om dit te sluit. Wanneer verskeie pop-ups oorlaai word, sluit `Esc` slegs die boonste laag.

## Ingebedde kaarte

Roep `boxCard(cls?)` aan om 'n kaart te skep wat dieselfde voorkoms as die pop-up het. Gebruik `$add(dom, card)` om dit in die bladsy in te voeg; die inhoud word deur die aanroeper gekoppel. Ingebedde kaarte het geen oorkoms, sluitknoppie of sleutelbordmonitering nie en is geskik vir vormvoorskou.

## Reeds gebonde pop-ups

- [Confirm](https://webc.site/zh/ui/Confirm) wag vir die gebruiker se bevestiging deur `await Confirm(titel, beskrywing)` aan te roep.
- [BoxMd](https://webc.site/zh/ui/BoxMd) vertoon 'n Markdown-dokument deur `await BoxMd(url)` aan te roep.
- [Auth](https://webc.site/zh/ui/Auth) initialiseer rekeningbestuur en roep, nadat die benodigde registrasie- en aanmeldingsmetodes ingeteken is, direk `await authOpen()` aan.
- [Captcha](https://webc.site/zh/ui/Captcha) gebruik `const [, open] = init(load, submit)` en roep daarna `await open()` aan.
- [I18n](https://webc.site/zh/ui/I18n) en [Search](https://webc.site/zh/ui/Search) verskaf onderskeidelik `i18nOpen` en `searchOpen`; na aanroep word 'n handmatige sluitfunksie teruggegee.

## Wag vir die gebruiker se aksie

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Bevestig'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` roep `done()` aan om goedkeuring aan te dui en lewer `true` terug. Die oorkoms, sluitknoppie, Esc of 'n afbreeksein lewer almal `false` terug. Wanneer die pop-up gesluit word, word die inhoud eers ontkoppel, die oorspronklike fokus herstel en daarna die wagting beëindig.

## Bestuur modale vensters en resultate

- `boxDialog(render, cls, dom?)` gee `[result, close]` terug. Roep `done(value)` aan om te voltooi en die besigheidsresultaat terug te gee; roep `close()` aan om te sluit, en `await result` lewer `false`.
- `boxScope(dialog)` gee `[open, dismiss]` terug. `await open(...args)` wag vir die resultaat. Wanneer die betrokke bladsy ontlaai word, roep `dismiss()` aan wat slegs die modale vensters wat deur hierdie bladsy oopgemaak is, toemaak; reeds ingediene besigheidsoperasies word voortgevoer.

## Sluiting self bestuur

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Wysigingsinhoud')
  $add(card, title)
  return () => {}
})
```

## Parameterverduideliking

- Die verstek-eksport `Box(render, dom?, cls?, onClose?, closable?)` gee die handmatige sluitfunksie `close()` terug.
- `render(card, boxClose)`：koppel die pop-upinhoud en kan ’n opruimingsfunksie teruggee
- `dom`：die teikenvat waarvoor die inhoud gekoppel word; gebruik standaard `$root()`
- `cls`：bykomende klassenaam wat by die wortelknooppunt `.Box` gevoeg word (byvoorbeeld `Wide` vir ’n breë pop-up)
- `onClose`：’n terugroepfunksie wat ná die pop-up se sluiting uitgevoer word
- `closable`: Of die masker, sluitknoppie en `Esc`-sluiting toegelaat word; standaard `true`
