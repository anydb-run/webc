# Modaali-ponnahdusikkuna (tukee peitettä, sulkemispainiketta ja Esc-sulkemista)

Ponnahdusikkuna näytetään keskelle, ja kortin sisältöä voidaan mukauttaa. Sen voi sulkea napsauttamalla kortin alapuolella olevaa pyöreää sulkemispainiketta tai peitettä. Kun useita ponnahdusikkunoita on päällekkäin, `Esc`-näppäin sulkee vain ylimmän.

## Sisäänrakennetut kortit

`boxCard(cls?)`-funktiolla luodaan ponnahdusikkunojen kanssa ulkonäköä jakava kortti. Sivulle lisätään se komennolla `$add(dom, card)`; sisällön liittää sivulle kutsuva osapuoli. Sisäänrakennetuissa korteissa ei ole peitettä, sulkemispainiketta eikä näppäimistön seurantaa, joten ne soveltuvat esimerkiksi lomakkeiden esikatseluun.

## Sitoutetut ponnahdusikkunat

- [Confirm](https://webc.site/zh/ui/Confirm) odottaa käyttäjän vahvistusta komennolla `await Confirm(otsikko, seloste)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) näyttää Markdown-asiakirjan komennolla `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) alustaa tilihallinnan ja rekisteröi tarvittavat kirjautumistavat, joiden jälkeen se kutsutaan suoraan komennolla `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) käyttää muotoa `const [, open] = init(load, submit)` ja kutsuu sen jälkeen `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) ja [Search](https://webc.site/zh/ui/Search) tarjoavat vastaavasti `i18nOpen`- ja `searchOpen`-toiminnot, jotka kutsun jälkeen palauttavat manuaalisen sulkemistoiminnon.

## Käyttäjän toiminnan odottaminen

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Vahvista'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` kutsuu `done()`-funktiota hyväksynnän merkitsemiseksi ja palauttaa `true`. Peite, sulkemispainike, Esc tai keskeytysmerkki palauttavat kaikki `false`. Suljettaessa sisältö puretaan ensin, alkuperäinen fokus palautetaan ja vasta sen jälkeen odotus päätetään.

## Ponnahdusikkunoiden ja tulosten hallinta

- `boxDialog(render, cls, dom?)` palauttaa `[result, close]`. `done(value)`-funktion kutsuminen viimeistelee toiminnon ja palauttaa sovellustuloksen; kun `close()`-funktiolla suljetaan, `await result` palauttaa `false`.
- `boxScope(dialog)` palauttaa `[open, dismiss]`. `await open(...args)` odottaa tulosta. Kun omistava sivu puretaan, `dismiss()`-funktion kutsuminen sulkee vain kyseisellä sivulla avatut ponnahdusikkunat, mutta jo lähetetyt liiketoimintaoperaatiot jatkavat suoritustaan.

## Sulkeutumisen itsenäinen hallinta

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vihjeen sisältö')
  $add(card, title)
  return () => {}
})
```

## Parametrien kuvaus

- Oletusvientinä on `Box(render, dom?, cls?, onClose?, closable?)`, joka palauttaa manuaalisen sulkemistoiminnon `close()`.
- `render(card, boxClose)`: liittää ponnahdusikkunan sisällön ja voi palauttaa siivousfunktion
- `dom`: liitännän kohdekonteneri, oletuksena käytetään `$root()`
- `cls`: perussolmukkeen `.Box`-luokkaan lisättävä lisäluokka (esim. `Wide` leveä ponnahdusikkuna)
- `onClose`: ponnahdusikkunan sulkemisen jälkeen kutsuttava ilmoituskutsu
- `closable`: Määrittää, sallitaanko sulkeminen peitteen napsautuksella, sulkemispainikkeella tai `Esc`-pikanäppäimellä. Oletusarvo on `true`
