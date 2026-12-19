# Modal popup (a’ toirt taic do mhasg, putan dùnaidh agus dùnadh le Esc)

Taisgear an t-uinneag pop-up ann am meadhan na sgrìn, agus faodar susbaint a' chairt a ghnàthachadh. Briog air a' phutain chearcallach dùnaidh aig bonn a' chairt no air an còmhdach gus a dhùnadh. Nuair a thèid grunn uinneagan pop-up a chur os a chèile, cha dhùn `Esc` ach am fear as àirde.

## Cairt ionadail

Gairm `boxCard(cls?)` gus cairt a chruthachadh aig a bheil an aon choltas ris an uinneag pop-up. Cleachd `$add(dom, card)` gus a cur a-steach don duilleag; bidh an neach-gairm a' ceangal a susbaint. Chan eil còmhdach, putan dùnaidh no èisteachd bàn-eachdraidh aig cairtean ionadail, agus tha iad freagarrach airson ro-shealladh foirmean.

## Uinneagan pop-up air an ceangal mar-thà

- [Confirm](https://webc.site/zh/ui/Confirm) feitheamh ri dearbhadh an neach-cleachdaidh tro `await Confirm(标题, 说明)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) taisgeil sgrìobhainn Markdown tro `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) thòisichidh e air riaghladh cunntais, agus às dèidh dòighean clàraidh is-logaidh a chlàradh mar a dh'fheumar, gairm dìreach `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) cleachd `const [, open] = init(load, submit)`, agus an uair sin gairm `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) agus [Search](https://webc.site/zh/ui/Search) a' toirt seachad `i18nOpen` agus `searchOpen` fa leth; nuair a thèid an gairm, tilleas iad gnìomh dùnaidh làimhe.

## Feitheamh ri gnìomh an neach-cleachdaidh

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Dearbhaich'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

Nuair a gheibhear `boxOpen(render, cls, signal?, dom?)` a gairm, chuirear `done()` an cèill gun deach aontachadh, agus tillear `true`. Ma thèid an còmhdach, am putan dùnaidh, `Esc` no comharra stad a chleachdadh, tillear `false`. Nuair a dhùinear, thèid an susbaint a sgrios an toiseach, an fòcas tùsail a thilleadh, agus an uair sin thèid an fhaiting a chrìochnachadh.

## Riaghladh uinneagan pop-up agus toraidhean

- Thilleas `boxDialog(render, cls, dom?)` `[result, close]`. Gairm `done(value)` gus crìochnachadh agus an toradh gnìomhachais a thilleadh; nuair a gheibhear `close()` a gairm airson dhùnadh, gheibhear `false` bho `await result`.
- Thilleas `boxScope(dialog)` `[open, dismiss]`. Feitheamh ris an toradh le `await open(...args)`. Nuair a thèid an duilleag bhuinichte a sgrios, gairm `dismiss()` gus dìreach na h-uinneagan pop-up a chaidh fhosgladh air an duilleag sin a dhùnadh; cumaidh na gnìomhan gnìomhachais a chaidh a chur air bhog a' dol air adhart.

## Dùnadh fo smachd fhèin

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'susbaint na rabhaidh')
  $add(card, title)
  return () => {}
})
```

## Mìneachadh nam paramadairean

- Thèid `Box(render, dom?, cls?, onClose?, closable?)` a-mach mar àbhaist, agus tilleas e an gnìomh dùnaidh làimhe `close()`.
- `render(card, boxClose)`：a’ ceangal susbaint na h-uinneige pop-up agus a’ tilleadh cearcall glanaidh
- `dom`：an t-ùghdarras ceangail, a’ cleachdadh `$root()` mar roghainn àbhaisteach
- `cls`：ainm-seòrsa a bharrachd a chuirear ris a’ phuing-ìre `.Box` (mar eisimpleir, `Wide` airson taisgeal farsaing)
- an t-ghairm-fhillte fiosrachaidh às dèidh an t-suidheachadh pop-up a dhùnadh
- `closable`: A bheil dùnadh le còmhdach, le putan-dùnaidh no le `Esc` air a cheadachadh; fo dheighilt `true`
