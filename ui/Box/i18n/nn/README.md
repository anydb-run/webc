# Modalt popupvindauge (støttar overlegg, lukkeknapp og lukking med Esc)

Vindauget visast sentrert, og kortinnhaldet kan tilpassast. Klikk på den runde lukkeknappen nedst på kortet eller på overleiet for å lukke. Når fleire vindauge er stablede, lukkar `Esc` berre det øvste.

## Innleira kort

Kall `boxCard(cls?)` for å opprette eit kort med same uttrykk som vindauget. Føyg det inn på sida med `$add(dom, card)`, og la den som kallar funksjonen, montere innhaldet. Innleira kort har korkje overleie, lukkeknapp eller tastaturhøyring, og eignar seg til førehandsvising av skjema.

## Vindauge som allereie er knytte

- [Confirm](https://webc.site/zh/ui/Confirm) ventar på brukarstadfesting med `await Confirm(tittel, forklaring)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) viser Markdown-dokument med `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initierer kontostyring og registrerer dei ønskje innloggingsmåta, før `await authOpen()` kallast direkte.
- [Captcha](https://webc.site/zh/ui/Captcha) brukar `const [, open] = init(load, submit)` og kallar deretter `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) og [Search](https://webc.site/zh/ui/Search) tilbyr høvesvis `i18nOpen` og `searchOpen`. Når dei kallast, returnerer dei ein funksjon for manuell lukking.

## Vente på brukarhandling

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

`boxOpen(render, cls, signal?, dom?)` kallar `done()` for å signalisere godkjening og returnerer `true`. Overleie, lukkeknapp, Esc eller avbrotssignal returnerer alle `false`. Ved lukking blir innhaldet først avmontert, det opphavlege fokuset gjenoppretta, og deretter avsluttast ventinga.

## Styring av vindauge og resultat

- `boxDialog(render, cls, dom?)` returnerer `[result, close]`. Kall `done(value)` for å fullføre og returnere forretningsresultatet. Når du kallar `close()` for å lukke, får du `false` frå `await result`.
- `boxScope(dialog)` returnerer `[open, dismiss]`. `await open(...args)` ventar på resultatet. Når den tilhøyrande sida blir avmontert, kallar du `dismiss()` for berre å lukke vindauga som vart opna på denne sida. Allereie sende forretningsoperasjonar held fram med å køyre.

## Egenstyring av lukking

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'tipsinnhald')
  $add(card, title)
  return () => {}
})
```

## Parametrarskildring

- Standardeksporten `Box(render, dom?, cls?, onClose?, closable?)` returnerer den manuelle lukkefunksjonen `close()`.
- `render(card, boxClose)`：monterer innhaldet i popup-vindauget og kan returnere ein oppryddingslukke
- monteringsmål for behaldaren, standard er `$root()`
- `cls`: ekstra klassenamn som blir lagde til rotelementet `.Box` (til dømes `Wide` for eit breitt popup-vindauge)
- `onClose`：varseleksjon som blir utløyst etter at popup-vindauget er lukka
- `closable`: Om lukking via overlegg, lukkeknapp og `Esc` er tillaten, standard `true`
