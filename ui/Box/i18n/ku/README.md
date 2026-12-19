# Pêncereya modî (piştgirî ji bo perdeya tarî, bişkojka girtinê û girtin bi Esc)

Pencerê di navenda ekranê de tê nîşandan, naveroka kartê dikare were xwerûkirin. Bi klîk li ser bişkoka girtinê ya dorhêlî ya li binê kartê an jî parastina reş, pencere tê girtin. Dema çend pencerên li ser hev bin, bi `Esc` tenê herî jorîn tê girtin.

## Kartên hundirîn

Bi `boxCard(cls?)` kartekê biafirînin ku xuyangê wê bi pencereyê re hevbeş e. Bi `$add(dom, card)` wê têxin nav rûpelê; naverok ji aliyê aliyê bangker ve tê girêdan. Kartên hundirîn parastina reş, bişkoka girtinê û guhêzana klavyeyê nînin; ji bo pêşdîtina formên xebatê guncaw in.

## Pencerên girtî

- [Confirm](https://webc.site/zh/ui/Confirm) bi `await Confirm(sernav, ravekirin)` piştî piştrastkirina bikarhêner radiweste.
- [BoxMd](https://webc.site/zh/ui/BoxMd) bi `await BoxMd(url)` belgeya Markdown nîşan dide.
- [Auth](https://webc.site/zh/ui/Auth) rêvebirina hesabê dest pê dike û piştî qeydkirina awayên têketinê li gorî pêdiviyê, rasterast `await authOpen()` bang dike.
- [Captcha](https://webc.site/zh/ui/Captcha) bi `const [, open] = init(load, submit)` tê bikaranîn, paşê `await open()` tê bangkirin.
- [I18n](https://webc.site/zh/ui/I18n) û [Search](https://webc.site/zh/ui/Search) bi rêzê `i18nOpen` û `searchOpen` peyda dikin; piştî bangkirinê fonksiyona girtina destan vedigerînin.

## Li benda çalakiya bikarhêner

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Piştrast bike'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` bi bangkirina `done()` nîşan dide ku pejirandine, `true` vedigerîne. Parastina reş, bişkoka girtinê, `Esc` an jî nîşana betalkirinê hemû `false` vedigerînin. Dema girtinê, pêşî naverok ji holê tê rakirin, fokusê berê tê vegerandin, paşê radiwestin qed dibe.

## Rêvebirina penceran û encaman

- `boxDialog(render, cls, dom?)` `[result, close]` vedigerîne. Bi bangkirina `done(value)` pêvajo tê qedandin û encama kar vedigerîne; dema `close()` ji bo girtinê tê bangkirin, `await result` nirxa `false` dide.
- `boxScope(dialog)` `[open, dismiss]` vedigerîne. `await open(...args)` li benda encamê radiweste. Dema rûpela têkildar ji holê were rakirin, bi bangkirina `dismiss()` tenê pencerên ku di wê rûpelê de hatine vekirin tên girtin; çalakiyên karê ku berê hatine şandin berdewam dikin.

## Kontrolkirina girtinê bi awayê xwe

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Naveroka agahdarî')
  $add(card, title)
  return () => {}
})
```

## Şîroveya parametran

- Bi awayê standart `Box(render, dom?, cls?, onClose?, closable?)` tê eksportkirin û fonksiyona girtina destan `close()` vedigerîne.
- `render(card, boxClose)`：naveoka penceşeyê ve girêdide û dikare girtina paqijkirinê vegerîne
- `dom`：containera armancê veqetîne, bi awayê bingehîn `$root()` bi kar tîne
- Klasa zêde ya ku bi girêka kokê `.Box` re tê girêdan (wek `Wide` ji bo pencereya pop-up a fireh)
- `onClose`：paşgirtina agahdarkirinê piştî girtina pencereya pop-up
- `closable`: ka parde, bişkoka girtinê û girtina bi `Esc` destûrdayî ne an na; bi xweber `true`
