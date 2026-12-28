# Modalt popupvindu (støtter overlay, lukkeknapp og lukking med Esc)

Popupvinduet vises sentrert, og kortinnholdet kan tilpasses. Klikk på den runde lukkeknappen under kortet eller på overlayen for å lukke. Stables flere popupvinduer, lukkes bare det øverste ved trykk på `Esc`.

## Innbygd kort

Kall `boxCard(cls?)` for å opprette et kort som deler utseende med popupvinduet. Bruk `$add(dom, card)` for å sette det inn på siden; innholdet monteres av kalleren. Innbygde kort har verken overlay, lukkeknapp eller tastaturlyttere, og egner seg for forhåndsvisning av skjemaer.

## Knyttede popupvinduer

- [Confirm](https://webc.site/zh/ui/Confirm) avventer brukerens bekreftelse via `await Confirm(tittel, beskrivelse)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) viser et Markdown-dokument via `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initialiserer kontostyring og registrerer logginn-metoder etter behov, hvoretter `await authOpen()` kalles direkte.
- [Captcha](https://webc.site/zh/ui/Captcha) bruker `const [, open] = init(load, submit)` og kaller deretter `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) og [Search](https://webc.site/zh/ui/Search) tilbyr henholdsvis `i18nOpen` og `searchOpen`, og returnerer en manuell lukkefunksjon ved kall.

## Avventer brukertilbakeføring

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Bekreft'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – kall `done()` for å indikere godkjenning, som returnerer `true`. Overlay, lukkeknapp, Esc eller et avbrøtssignal returnerer alle `false`. Ved lukking untlastes først innholdet, den opprinnelige fokus gjenopprettes, og ventingen avsluttes.

## Administrer popupvinduer og resultater

- `boxDialog(render, cls, dom?)` returnerer `[result, close]`. Kall `done(value)` for å fullføre og returnere forretningsresultatet. Når `close()` kalles for å lukke, gir `await result` `false`.
- `boxScope(dialog)` returnerer `[open, dismiss]`. `await open(...args)` avventer resultatet. Ved å kalle `dismiss()` når den tilhørende siden untlastes, lukkes bare popupvinduene åpnet på denne siden; allredje innsendte forretningsoperasjoner fortsetter.

## Kontroller lukkingen selv

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Meldingsinnhold')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivelse

- Standardutførselen `Box(render, dom?, cls?, onClose?, closable?)` returnerer den manuelle lukkefunksjonen `close()`.
- `render(card, boxClose)`: Monterer popupinnholdet og kan returnere en oppryddingsfunksjon
- `dom`: Målcontaineren for montering, standard er `$root()`
- `cls`: Ekstra klasser som legges til rotknuten `.Box` (f.eks. `Wide` for et bredt popupvindu)
- `onClose`: Callback som utløses etter at popupvinduet lukkes
- `closable`: Om klikk på overlay, lukkeknapp og Esc-tast er tillatt for å lukke. Standardverdi: `true`
