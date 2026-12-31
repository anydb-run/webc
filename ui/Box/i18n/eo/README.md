# Moda popa panelo (subtenante ŝirmilon, fermobutonon kaj Esc-fermon)

La pop-upo montriĝas centre; la enhavo de la karto estas personecigebla. Premu la rondan fermobutonon sub la karto aŭ la supermetitan tavolon por fermi ĝin. Kiam pluraj pop-upoj supermetas sin, premado de `Esc` fermas nur la plej supran.

## Enkorpigitaj kartoj

Voku `boxCard(cls?)` por krei karton kun la sama aspekto kiel la pop-upo. Enmetu ĝin en la paĝon per `$add(dom, card)`; la enhavon aldonas la vokanto. Enkorpigitaj kartoj ne havas supermetitan tavolon, fermobutonon aŭ klavaran aŭskultadon, kaj taŭgas por antaŭrigardo de formularoj.

## Jam ligitaj pop-upoj

- [Confirm](https://webc.site/zh/ui/Confirm) atendas la konfirmon de la uzanto per `await Confirm(titolo, klarigo)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) montras Markdown-dokumenton per `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicialigas la administradon de kontoj kaj, post laŭbezone registri ensalutmanieron, rekte vokas `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) uzas `const [, open] = init(load, submit)`, kaj poste vokas `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) kaj [Search](https://webc.site/zh/ui/Search) respektive provizas `i18nOpen` kaj `searchOpen`; post voko ili returnas funkcion por manuala fermo.

## Atendi agadon de la uzanto

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Konfirmi'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` vokas `done()` por indiki akcepton kaj returnas `true`. Supermetita tavolo, fermobutono, Esc aŭ interrompa signalo ĉiuj returnas `false`. Ĉe fermo oni unue malinstalas la enhavon, restarigas la originan fokuson, kaj poste finas la atendadon.

## Administri pop-upojn kaj resultojn

- `boxDialog(render, cls, dom?)` returnas `[result, close]`. Voko de `done(value)` finas kaj returnas la komercan rezulton; voko de `close()` por fermi kaŭzas, ke `await result` donu `false`.
- `boxScope(dialog)` returnas `[open, dismiss]`. `await open(...args)` atendas la rezulton. Kiam la apartena paĝo estas malinstalita, voko de `dismiss()` fermas nur la pop-upojn malfermitajn en tiu paĝo; jam senditaj komercaj operacioj plu plenumiĝas.

## Memstare regi la fermadon

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Averta enhavo')
  $add(card, title)
  return () => {}
})
```

## Priskribo de parametroj

- La defaŭlta eksporto `Box(render, dom?, cls?, onClose?, closable?)` returnas la funkcion `close()` por manuala fermo.
- `render(card, boxClose)`: Instali la enhavon de la popa panelo kaj eventuale revenigi purigan fermaĵon
- `dom`: La celo por instalo, defaŭte uzas `$root()`
- `cls`: Aldona klasonomo al la radnodo `.Box` (kiel `Wide` por larĝa panelo)
- `onClose`: Sciiga kallongo post la fermo de la panelo
- `closable`: Ĉu permesi fermadon per la kovrilo, la ferma butono kaj la klavkombino `Esc`; defaŭlte `true`
