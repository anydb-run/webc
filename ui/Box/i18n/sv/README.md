# Modal popup (stöd för overlay, stängningsknapp och stängning med Esc)

Popup-fönstret visas centrerat och kortinnehållet kan anpassas. Klicka på den runda stängningsknappen under kortet eller på överlagringen för att stänga. När flera popup-fönster visas ovanpå varandra stängs endast det översta vid tryck på `Esc`.

## Inbäddade kort

Anropa `boxCard(cls?)` för att skapa ett kort som delar utseende med popup-fönstret. Infoga det i sidan med `$add(dom, card)`; innehållet monteras av anroparen. Inbäddade kort saknar överlager, stängningsknapp och tangentbordslyssnare, vilket passar för förhandsgranskning av formulär.

## Förbundna popup-fönster

- [Confirm](https://webc.site/zh/ui/Confirm) väntar på användarens bekräftelse via `await Confirm(标题, 说明)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) visar ett Markdown-dokument via `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initierar kontohantering och registrerar inloggningsmetoder vid behov, varefter `await authOpen()` anropas direkt.
- [Captcha](https://webc.site/zh/ui/Captcha) Använd `const [, open] = init(load, submit)` och anropa sedan `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) och [Search](https://webc.site/zh/ui/Search) tillhandahåller respektive `i18nOpen` och `searchOpen`. Anropet returnerar en manuell stängningsfunktion.

## Vänta på användarens åtgärd

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Bekräfta'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)`: anrop av `done()` anger godkännande och returnerar `true`. Mask, stängningsknapp, Esc eller avbrottsignal returnerar alla `false`. Vid stängning avlägsnas först innehållet, det ursprungliga fokus återställs och därefter avslutas väntan.

## Hantera popupfönster och resultat

- `boxDialog(render, cls, dom?)` returnerar `[result, close]`. Anrop av `done(value)` slutför och returnerar affärsresultatet. Vid anrop av `close()` blir `await result` värdet `false`.
- `boxScope(dialog)` returnerar `[open, dismiss]`. `await open(...args)` väntar på resultatet. Vid avlägsnande av den tillhörande sidan anropas `dismiss()` som endast stänger de popupfönster som öppnats på just denna sida; redan inskickade affärsåtgärder fortsätter att exekveras.

## Egen kontroll av stängning

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vägledande innehåll')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivning

- Standardexporten `Box(render, dom?, cls?, onClose?, closable?)` returnerar den manuella stängningsfunktionen `close()`.
- render(card, boxClose)：Monterar popup-innehållet och kan returnera en städningsfunktion
- dom：Målcontainern för montering, använder som standard `$root()`
- cls：Extra klassnamn som läggs till rotnodens `.Box` (t.ex. `Wide` för en bred popup)
- onClose：Callback som anropas när popupen stängs
- `closable`: Bestämmer om klick på overlay, stängningsknapp och `Esc`-tangenten ska stänga. Standard: `true`
