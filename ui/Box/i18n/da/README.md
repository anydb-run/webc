# Modal popup (understøtter overlay, lukkeknap og lukning med Esc)

Pop-op-vinduet vises centreret, og kortindholdet kan tilpasses efter behov. Klik på den runde lukkeknap under kortet eller på overlayet for at lukke. Når flere pop-ops vises i lag, lukkes kun det øverste ved at trykke på `Esc`.

## Indlejrede kort

Kal `boxCard(cls?)` for at oprette et kort, der deler udseende med pop-op-vinduet. Indsæt det på siden med `$add(dom, card)`, og lad kalderen montere indholdet. Indlejrede kort har hverken overlay, lukkeknap eller tastaturovervågning og egner sig til forhåndsvisning af formularer.

## Forudknyttede pop-ops

- [Confirm](https://webc.site/zh/ui/Confirm) afventer brugerens bekræftelse via `await Confirm(titel, beskrivelse)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) viser et Markdown-dokument via `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initialiserer kontostyring og registrerer loginmetoder efter behov, hvorefter `await authOpen()` kaldes direkte.
- [Captcha](https://webc.site/zh/ui/Captcha) bruger `const [, open] = init(load, submit)`, hvorefter `await open()` kaldes.
- [I18n](https://webc.site/zh/ui/I18n) og [Search](https://webc.site/zh/ui/Search) tilbyder henholdsvis `i18nOpen` og `searchOpen`, som returnerer en manuel lukkefunktion.

## Afventer brugerhandling

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Bekræft'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – et kald til `done()` angiver godkendelse og returnerer `true`. Overlay, lukkeknap, Esc eller et afbrydelsessignal returnerer alle `false`. Ved lukning fjernes indholdet først, det oprindelige fokus gendannes, og derefter afsluttes afventningen.

## Administrer pop-ops og resultater

- `boxDialog(render, cls, dom?)` returnerer `[result, close]`. Et kald til `done(value)` afslutter med forretningsresultatet, og et kald til `close()` giver `false` ved `await result`.
- `boxScope(dialog)` returnerer `[open, dismiss]`. `await open(...args)` afventer resultatet. Ved at kalde `dismiss()` ved afmontering af den tilhørende side lukkes kun de pop-ops, der blev åbnet på denne side, mens allerede indsendte forretningshandlinger fortsætter.

## Manuelt kontrol af lukning

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vejledningsindhold')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivelse

- Standardudførslen eksporterer `Box(render, dom?, cls?, onClose?, closable?)` og returnerer en manuel lukkefunktion `close()`.
- `render(card, boxClose)`: Monter popup-indholdet og returner eventuelt en opryddelses-closure
- `dom`: Monteringscontainer; standardværdien er `$root()`
- `cls`: Yderligere klasser, der føjes til rodnodens `.Box` (f.eks. `Wide` for en bred popup)
- `onClose`: Callback, der udløses efter lukning af popuppen
- `closable`: Om lukning via overlay, lukkeknapp og `Esc` er tilladt. Standard: `true`
