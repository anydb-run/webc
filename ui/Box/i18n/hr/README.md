# Modalni iskačući prozor (podržava masku, gumb za zatvaranje i zatvaranje tipkom Esc)

Iskočeći prozor prikazuje se u sredini, a sadržaj kartice može se prilagoditi. Može se zatvoriti klikom na okrugli gumb za zatvaranje ispod kartice ili na preklopnu masku. Kada je više iskočenih prozora preklopljeno, tipka `Esc` zatvara samo onaj koji je najviše na vrhu.

## Ugrađene kartice

Pozivanjem `boxCard(cls?)` stvara se kartica s izgledom koji se dijeli s iskočenim prozorom. Umetnite je na stranicu pomoću `$add(dom, card)`, a sadržaj dodaje pozivatelj. Ugrađene kartice nemaju preklopnu masku, gumb za zatvaranje ni nadzor tipkovnice, pa su prikladne za pregled obrazaca.

## Već povezani iskočeni prozori

- [Confirm](https://webc.site/zh/ui/Confirm) čeka potvrdu korisnika putem `await Confirm(naslov, opis)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) prikazuje Markdown dokument putem `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicijalizira upravljanje računima, a nakon potrebnog postavljanja načina registracije i prijave izravno pozove `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) koristi `const [, open] = init(load, submit)`, a zatim poziva `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) i [Search](https://webc.site/zh/ui/Search) pružaju redom `i18nOpen` i `searchOpen`, a nakon poziva vraćaju funkciju za ručno zatvaranje.

## Čekanje korisničke radnje

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Potvrdi'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` poziva `done()` kako bi označio odobrenje i vraća `true`. Preklopna maska, gumb za zatvaranje, Esc ili signal prekida vraćaju `false`. Pri zatvaranju najprije se uklanja sadržaj i vraća prethodno fokusirani element, a zatim se prekida čekanje.

## Upravljanje iskočenim prozorima i rezultatima

- `boxDialog(render, cls, dom?)` vraća `[result, close]`. Pozivom `done(value)` dovršava se radnja i vraća poslovni rezultat, a pozivom `close()` pri zatvaranju `await result` vraća `false`.
- `boxScope(dialog)` vraća `[open, dismiss]`. `await open(...args)` čeka rezultat. Pri uklanjanju pripadne stranice pozovite `dismiss()` kako biste zatvorili samo iskočene prozore otvorene na toj stranici; poslovne radnje koje su već poslane nastavljaju se izvršavati.

## Samostalno upravljanje zatvaranjem

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Sadržaj obavijesti')
  $add(card, title)
  return () => {}
})
```

## Objašnjenje parametara

- Zadan izvoz `Box(render, dom?, cls?, onClose?, closable?)` vraća funkciju za ručno zatvaranje `close()`.
- `render(card, boxClose)`：montira sadržaj iskačuće prozora i može vratiti zatvarač za čišćenje
- `dom`：ciljni kontejner za montiranje, zadano se koristi `$root()`
- `cls`：Dodatno ime klase koje se pridodaje korijenskom čvoru `.Box` (npr. `Wide` za široki iskačući prozor)
- `onClose`：Povratna funkcija obavijesti nakon zatvaranja skočnog prozora
- `closable`: Određuje dopušta li se zatvaranje klikom na prekrivku, gumbom za zatvaranje ili tipkom `Esc`, zadano `true`
