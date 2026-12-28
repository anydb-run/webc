# Modalinis iššokantis langas (palaiko užtemdymą, uždarymo mygtuką ir uždarymą klavišu Esc)

Iššokantysis langas rodomas centre, kortelės turinį galima pritaikyti. Spustelėjus apvalų uždarymo mygtuką po kortele arba užuolaidą, jis uždaromas. Suklostius kelis iššokančius langus, paspaudus `Esc` uždaro tik viršutinis.

## Įterpta kortelė

Kreipiantis į `boxCard(cls?)` sukuriamas kortelė, dalijanti išvaizdą su iššokamuoju langu. `$add(dom, card)` įterpiama į puslapį, turinį prisijungia kreipiantysis. Įterpta kortelė neturi užuolaidos, uždarymo mygtuko ir klaviatūros stebėjimo – tinka formos peržiūrui.

## Susietas iššokamasis langas

- [Confirm](https://webc.site/zh/ui/Confirm) – laukiamas vartotojo patvirtinimas per `await Confirm(žinutė, aprašymas)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) – rodo Markdown dokumentą per `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) – inicializuoja paskyros valdymą, registruoja prisijungimo būdą pagal poreikį, tada tiesiogiai kreipiasi `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) – naudojamas `const [, open] = init(load, submit)`, tada kreipiamasi `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) ir [Search](https://webc.site/zh/ui/Search) – atitinkamai pateikia `i18nOpen` ir `searchOpen`; po kvietimo grąžinamos rankinės uždarymo funkcijos.

## Laukiama vartotojo veiksmo

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Patvirtinti'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

Kreipiantis į `boxOpen(render, cls, signal?, dom?)`, kvietus `done()`, reiškiamas praleidimas ir grąžinama `true`. Užuolaida, uždarymo mygtukas, `Esc` arba nutraukimo signalas grąžo `false`. Uždarant pirmiausia atjunkamas turinys, atstatomas pirminis fokusas, tada baigiama laukti.

## Iššokamų langų ir rezultatų valdymas

- `boxDialog(render, cls, dom?)` grąžina `[result, close]`. Kreipiantis į `done(value)` baigiamas ir grąžinamas verslo rezultatas; kviečiant `close()` uždaryti, `await result` duoda `false`.
- `boxScope(dialog)` grąžina `[open, dismiss]`. `await open(...args)` laukia rezultato. Atjunkant priklausančią puslapio dalį, kreipimasis į `dismiss()` uždaro tik šiame puslapyje atidarytus iššokamus langus; jau pateikti verslo veiksmai toliau vykdomi.

## Savarankiškas uždarymo valdymas

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Pranešimo turinys')
  $add(card, title)
  return () => {}
})
```

## Parametrų aprašymas

- Numatytoji eksportas `Box(render, dom?, cls?, onClose?, closable?)` grąžina rankinę uždarymo funkciją `close()`.
- `render(card, boxClose)`: primontuoja iškylančiojo lango turinį ir gali grąžinti valymo uždaromąją funkciją
- `dom`: primontavimo tikslinis konteineris, pagal nutylėjimą naudojamas `$root()`
- papildoma klasės pavadinimo reikšmė, pridedama prie šakninio elemento `.Box` (pvz., `Wide` – plonas iššokantis langas)
- pranešimo grąžinamasis kvietimas po dialogo lango uždarymo
- `closable`: ar leidžia uždaryti paspaudus ant užsklandos, paspaudus uždarymo mygtuką arba paspaudus `Esc` klavišą; pagal nutylėjimą `true`
