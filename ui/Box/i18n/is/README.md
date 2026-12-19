# Modal gluggi（styður bakgrunnsskja、lokhnipt og lokun með Esc）

Sprettiglugginn birtist í miðju skjás og hægt er að sérsníða innihald kortsins. Loka má honum með því að smella á hringlaga lokunartakkið neðan við kortið eða á yfirbygginguna. Þegar fleiri sprettigluggar liggja ofan á hvort öðru lokar `Esc` aðeins efsta glugganum.

## Innfelld kort

Kallaðu `boxCard(cls?)` til að búa til kort sem deilir útliti sprettigluggans. Settu það inn á síðuna með `$add(dom, card)` og láttu kallið fasta innihaldinu. Innfelld kort eru án yfirbyggingar, lokunartakka og lyklaborðseftirlits og henta vel til forskoða af eyðublöðum.

## Sprettigluggar sem þegar eru bundnir

- [Confirm](https://webc.site/zh/ui/Confirm) bíður eftir staðfestingu notanda með `await Confirm(titill, lýsing)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) sýnir Markdown-skjöl með `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) stillir upp aðgangsstýringu og skráir innskráningaraðferðir eftir þörfum, en kallaðu síðan beint `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) notar `const [, open] = init(load, submit)` og kallar síðan `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) og [Search](https://webc.site/zh/ui/Search) bjóða á viðeigandi hátt upp á `i18nOpen` og `searchOpen`. Eftir köll skila þau falli sem hægt er að kalla til að loka glugganum handvirkt.

## Bíða eftir aðgerð notanda

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Staðfesta'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – kallið á `done()` til að lýsa því yfir að aðgerðin hafi verið samþykkt, og fallið skilar `true`. Yfirbygging, lokunartakki, Esc eða stöðvunarskýrsla skila öll `false`. Við lokun er innihaldinu fyrst hreinsað út, upphaflegu fókusinu endurheimt og bíðinu síðan lokið.

## Stýra sprettigluggum og niðurstöðum

- `boxDialog(render, cls, dom?)` skilar `[result, close]`. Kallið á `done(value)` til að ljúka og skila viðskiptaniðurstöðu; þegar `close()` er kallað til að loka skilar `await result` `false`.
- `boxScope(dialog)` skilar `[open, dismiss]`. `await open(...args)` bíður eftir niðurstöðunni. Þegar viðkomandi síða er fjarlægð skal kalla `dismiss()` til að loka aðeins þeim sprettigluggum sem opnaðir voru á þessari síðu; þegar viðskiptaaðgerðir sem þegar hafa verið sendar halda áfram að keyra.

## Stýra lokun sjálfur

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tilkynning')
  $add(card, title)
  return () => {}
})
```

## Lýsing á stikum

- Sjálfgefið útflutning skilar `Box(render, dom?, cls?, onClose?, closable?)` handvirku lokunarfalli `close()`.
- `render(card, boxClose)`：Setur upp gluggainnihald og getur skilað hreinsunarlukki
- `dom`：Markbútur，sjálfgefið notar `$root()`
- `cls`：Aukahlutfall sem er bætt við `.Box` rótunóðu（t.d. `Wide` breiður gluggi）
- `onClose`：Tilkynningarendurköllun eftir að gluggi er lokaður
- `closable`: Hvort leyfa á lokun með bakgrunnsþekju, lokunartakka og `Esc`; sjálfgefið `true`.
