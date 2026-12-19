# Modaal pop-upvenster (ondersteunt overlay, sluitknop en sluiten met Esc)

Dialogs worden centraal weergegeven; de kaartinhoud is aanpasbaar. Sluiten kan via de ronde sluitknop onder de kaart of de overlay. Bij gestapelde dialogs sluit `Esc` alleen de bovenste.

## Ingebedde kaart

`boxCard(cls?)` aanroepen voor een kaart die dezelfde uitstraling deelt als de dialog. Met `$add(dom, card)` in de pagina invoegen; de inhoud wordt door de aanroeper gemonteerd. Ingembedde kaarten hebben geen overlay, sluitknop of toetsenbordluisters, wat ze geschikt maakt voor formulierpreview.

## Gebonden dialogs

- [Confirm](https://webc.site/zh/ui/Confirm) wacht op bevestiging van de gebruiker via `await Confirm(titel, omschrijving)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) toont een Markdown-document via `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initialiseert accountbeheer en registreert aanmeldingsmethoden naar behoefte; daarna `await authOpen()` direct aanroepen.
- [Captcha](https://webc.site/zh/ui/Captcha) gebruikt `const [, open] = init(load, submit)`, daarna `await open()` aanroepen.
- [I18n](https://webc.site/zh/ui/I18n) en [Search](https://webc.site/zh/ui/Search) bieden respectievelijk `i18nOpen` en `searchOpen`; na aanroepen wordt een manuele sluitfunctie teruggegeven.

## Wachten op gebruikerstoetsen

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Bevestigen'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – `done()` aanroepen geeft goedkeuring aan en levert `true` op. Overlay, sluitknop, Esc of een abortsignaal leveren `false` op. Bij sluiten wordt eerst de inhoud ontmanteld en de oorspronkelijke focus hersteld, waarna de afwachting eindigt.

## Dialogs en resultaten beheren

- `boxDialog(render, cls, dom?)` levert `[result, close]` op. `done(value)` voltooit en geeft het zakelijke resultaat; bij `close()` levert `await result` `false` op.
- `boxScope(dialog)` levert `[open, dismiss]` op. `await open(...args)` wacht op het resultaat. Bij het ontmantelen van de betreffende pagina sluit `dismiss()` alleen dialogs die vanuit deze pagina zijn geopend; reeds verzonden zakelijke handelingen worden voortgezet.

## Sluiting zelfstandig beheren

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tipinhoud')
  $add(card, title)
  return () => {}
})
```

## Parameterbeschrijving

- De standaardexport `Box(render, dom?, cls?, onClose?, closable?)` levert de manuele sluitfunctie `close()` op.
- `render(card, boxClose)`：koppelt de pop-upinhoud en kan een cleanup-closure retourneren
- `dom`：het doelcontainer waaraan wordt gekoppeld, standaard wordt `$root()` gebruikt
- `cls`：extra klassennaam die wordt toegevoegd aan het rootelement `.Box` (bijv. `Wide` voor een brede pop-up)
- `onClose`：callback die wordt uitgevoerd nadat de pop-up is gesloten
- `closable`: Geeft aan of sluiten via de overlay, de sluitknop en de `Esc`-toets is toegestaan, standaard `true`
