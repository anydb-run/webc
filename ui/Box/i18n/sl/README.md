# Modalno pojavno okno (podpira prekrivno plast, gumb za zaprtje in zaprtje s tipko Esc)

Vmesniško okno se prikaže na sredini zaslona, njegovo vsebino pa je mogoče prilagoditi. Zapre se s klikom na okrogel gumb za zapiranje pod kartico ali na prekrivno plast. Če se več vmesniških oken prekriva, tipka `Esc` zapre samo najzunanje.

## Vstavljene kartice

S klicem `boxCard(cls?)` ustvarite kartico z enakim videzom kot vmesniško okno. Z `$add(dom, card)` jo vstavite na stran, vsebino pa priključi klicatelj. Vstavljene kartice nimajo prekrivne plasti, gumba za zapiranje niti spremljanja tipkovnice, zato so primerne za predogled obrazcev.

## Povezana vmesniška okna

- [Confirm](https://webc.site/zh/ui/Confirm) prek `await Confirm(naslov, pojasnilo)` čaka na potrditev uporabnika.
- [BoxMd](https://webc.site/zh/ui/BoxMd) prek `await BoxMd(url)` prikaže dokument Markdown.
- [Auth](https://webc.site/zh/ui/Auth) inicializira upravljanje računov in po potrebi registrira načine prijave, nato pa neposredno kliče `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) uporablja `const [, open] = init(load, submit)`, nato pa kliče `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) in [Search](https://webc.site/zh/ui/Search) ponujata `i18nOpen` oziroma `searchOpen`; po klicu vrneta funkcijo za ročno zapiranje.

## Čakanje na uporabnikovo dejanje

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Potrdi'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` s klicem `done()` sporoči uspešno potrditev in vrne `true`. Prekrivna plast, gumb za zapiranje, tipka Esc ali signal prekinitve vrnejo `false`. Ob zapiranju se najprej odstrani vsebina in obnovi prejšnje žarišče, nato pa se konča čakanje.

## Upravljanje vmesniških oken in rezultatov

- `boxDialog(render, cls, dom?)` vrne `[result, close]`. S klicem `done(value)` se dejanje zaključi in vrne poslovni rezultat; ob klicu `close()` pa `await result` vrne `false`.
- `boxScope(dialog)` vrne `[open, dismiss]`. `await open(...args)` čaka na rezultat. Ob odstranitvi pripadajoče strani se kliče `dismiss()`, s čimer se zaprejo samo vmesniška okna, odprta na tej strani, poslovna dejanja, že poslana v izvedbo, pa se nadaljujejo.

## Lastno nadzorovanje zapiranja

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vsebina opomnika')
  $add(card, title)
  return () => {}
})
```

## Opis parametrov

- Privzeto se izpostavi `Box(render, dom?, cls?, onClose?, closable?)`, ki vrne funkcijo za ročno zapiranje `close()`.
- render(card, boxClose): prilepi vsebino pojavnega okna in lahko vrne zapiralno zaporko
- `dom`: ciljni vsebnik za priklop, privzeto se uporablja `$root()`
- `cls`: Dodatno razredno ime, ki se doda korenskemu vozlišču `.Box` (npr. `Wide` za široko pojavno okno)
- Obvestilni povratni klic po zaprtju pojavnega okna
- `closable`: Določi, ali so dovoljena zaprtja s prekrivno plastjo, gumbom za zaprtje in s tipko `Esc`; privzeto `true`
