# Modalko irteera-papera (maskara, itxiera-botoia eta Esc bidezko itxiera onartzen ditu)

Modala zentroan agertzen da, eta karta-edukia pertsonalizatu daiteke. Karta azpiko itxi-botoi zirkularrak edo maska sakatzean ixten da. Hainbat modal pilatuta badaude, `Esc` sakatzean goikoa besterik ez ixten da.

## Barne-montatutako karta

`boxCard(cls?)` deitu eta modalarekin antzeko itxura duen karta sortu. `$add(dom, card)` erabili orrian txertatzeko; edukia deitzaileak montatzen du. Barne-montatutako kartak ez du maskarik, itxi-botoirik ezta teklatu entzuleik; formularioen aurrebistaetarako egokia da.

## Lotutako modalak

- [Confirm](https://webc.site/zh/ui/Confirm) `await Confirm(izena, azalpena)` bidez espero erabiltzailearen berrespena.
- [BoxMd](https://webc.site/zh/ui/BoxMd) `await BoxMd(url)` bidez Markdown dokumentuak erakusten ditu.
- [Auth](https://webc.site/zh/ui/Auth) kontu-kudeaketa hasieratzen du, sarrera-metodoak beharrezkoa denean erregistratzen ditu, eta gero zuzenean `await authOpen()` deitzen du.
- [Captcha](https://webc.site/zh/ui/Captcha) `const [, open] = init(load, submit)` erabiltzen du, eta gero `await open()` deitzen du.
- [I18n](https://webc.site/zh/ui/I18n) eta [Search](https://webc.site/zh/ui/Search) `i18nOpen` eta `searchOpen` eskaintzen dute hurrenez hurren; deitu ondoren eskuz ixteko funtzioa itzultzen dute.

## Erabiltzailearen ekintza itxaron

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Berretsi'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` `done()` deitu gero onarpena adierazten du eta `true` itzultzen du. Maska, itxi-botoia, Esk edo utziko-seinaleak `false` itzultzen dute. Itxi-unean lehenik edukiak deskonexatzen ditu, jatorrizko fokua berreskuratzen du eta gero itxaropena amaitzen du.

## Modalak eta emaitzak kudeatu

- `boxDialog(render, cls, dom?)` `[result, close]` itzultzen du. `done(value)` deitu gero negozio-emaitza amaitu eta itzultzen du; `close()` deitu gero `await result` `false` ematen du.
- `boxScope(dialog)` `[open, dismiss]` itzultzen du. `await open(...args)` emaitza itxaroten du. Eskualdeko orria deskargatzean `dismiss()` deitu gero orri horretan irekitako modalak besterik ez ixten dira; bidalita dauden negozio-eragiketak jarraitzen dute.

## Itxera eskuz kudeatu

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Abisuko edukia')
  $add(card, title)
  return () => {}
})
```

## Parametroen azalpena

- Esportazio lehenetsia `Box(render, dom?, cls?, onClose?, closable?)` eskuz ixteko funtzioa `close()` itzultzen du.
- `render(card, boxClose)`: irteera-papera barruko edukia muntatzen du, eta garbitze-ixapen bat itzuli dezake.
- `dom`: muntatzeko helburuko edukiontzia; lehenetsiz `$root()` erabiltzen da.
- `cls`: erro-nodora gehituko den `.Box` klase osagarria (adibidez, `Wide` irteera-papera zabal baterako).
- `onClose`: irteera-papera ixtean deituko den jakinarazpen-eragiketa.
- `closable`: gainazalaren gaineko klikak, itxiera-botoia eta `Esc` tekla bidez itzitea baimentzen den ala ez; balio lehenetsia `true`
