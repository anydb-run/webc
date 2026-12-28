# Modaalne hüpikaken (toetab varjutust, sulgemisnuppu ja Esc-klahviga sulgemist)

Pop-up kuvatakse ekraani keskel, kaardi sisu on kohandatav. Sulgemiseks klõpsake kaardi all olevat ümmargust sulgemisnuppu või varikatet. Mitme ülekattuva pop-upi korral sulgeb `Esc` ainult ülemise.

## Sisemine kaart

`boxCard(cls?)` loob pop-upiga sama välimusega kaardi. Kasutage `$add(dom, card)` selle lehele lisamiseks; sisu lisab selle kutsuja. Sisemisel kaardil puuduvad varikate, sulgemisnupp ja klaviatuuri jälgimine, mistõttu sobib see vormide eelvaatamiseks.

## Sidunud pop-upid

- [Confirm](https://webc.site/zh/ui/Confirm) ootab kasutaja kinnitust `await Confirm(pealkiri, selgitus)` kaudu.
- [BoxMd](https://webc.site/zh/ui/BoxMd) kuvab Markdowni-dokumenti `await BoxMd(url)` kaudu.
- [Auth](https://webc.site/zh/ui/Auth) alustab konto haldamist ning pärast vajalike registreerimis- ja sisselogimisviiside määramist kutsutakse otse `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) kasutab `const [, open] = init(load, submit)` ning seejärel kutsutakse `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) ja [Search](https://webc.site/zh/ui/Search) pakuvad vastavalt `i18nOpen` ja `searchOpen`, mis kutsumisel tagastavad käsitsi sulgemise funktsiooni.

## Kasutaja tegevuse ootamine

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Kinnita'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – `done()` kutsutakse kinnitamiseks ja tagastatakse `true`. Varikate, sulgemisnupp, Esc või tühistamissignaal tagastavad `false`. Sulgemisel eemaldatakse kõigepealt sisu, taastatakse algne fookus ja seejärel lõpetatakse ootamine.

## Pop-upide ja tulemuste haldamine

- `boxDialog(render, cls, dom?)` tagastab `[result, close]`. `done(value)` kutsutakse lõpetamiseks ja äritulemuse tagastamiseks; `close()` kutsudes tagastab `await result` väärtuse `false`.
- `boxScope(dialog)` tagastab `[open, dismiss]`. `await open(...args)` ootab tulemust. Lehe eemaldamisel kutsutakse `dismiss()`, et sulgeda ainult sellel lehel avatud pop-upid; juba esitatud äritegevused jätkuvad.

## Sulgemise käsitsi juhtimine

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Viite sisu')
  $add(card, title)
  return () => {}
})
```

## Parameetrite kirjeldus

- Vaikeeksport `Box(render, dom?, cls?, onClose?, closable?)` tagastab käsitsi sulgemise funktsiooni `close()`.
- `render(card, boxClose)`：paigaldab pop-up’i sisu ja võib tagastada puhastamise sulgemisfunktsiooni
- `dom`：sihtkonteiner, kuhu paigaldada; vaikimisi kasutatakse `$root()`
- `cls`：lisaklass, mis lisatakse juur sõlmele `.Box` (nt `Wide` lai pop-up)
- `onClose`：teavituskutseline funktsioon pärast pop-up’i sulgemist
- `closable`: kas lubada sulgemine maski, sulgemisnupu ja `Esc`-klahviga; vaikimisi `true`
