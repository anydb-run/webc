# Modalais uznirstošais logs (atbalsta aizsegumu, aizvēršanas pogu un aizvēršanu ar taustiņu Esc)

Uznirstošais logs tiek parādīts centrā, un kartes saturu var pielāgot. To var aizvērt, noklikšķinot uz apaļās aizvēršanas pogas kartes apakšā vai uz aizsegas. Ja ir uzlikti vairāki uznirstošie logi, taustiņš `Esc` aizver tikai augšējo.

## Iegultā karte

Izmantojot `boxCard(cls?)`, var izveidot karti ar tādu pašu izskatu kā uznirstošajam logam. Ievietojiet to lapā ar `$add(dom, card)`; saturu pievieno izsaukējs. Iegultajai kartei nav aizsegas, aizvēršanas pogas un tastatūras notikumu klausīšanās, tāpēc tā ir piemērota veidlapu priekšskatīšanai.

## Jau piesaistītie uznirstošie logi

- [Confirm](https://webc.site/zh/ui/Confirm) ļauj gaidīt lietotāja apstiprinājumu, izmantojot `await Confirm(标题, 说明)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) ļauj parādīt Markdown dokumentu, izmantojot `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializē kontu pārvaldību un pēc nepieciešamības reģistrē pieteikšanās veidus; pēc tam tieši izsauciet `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) izmanto `const [, open] = init(load, submit)`, pēc tam izsauciet `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) un [Search](https://webc.site/zh/ui/Search) nodrošina attiecīgi `i18nOpen` un `searchOpen`; pēc izsaukšanas atgriež funkciju manuālai aizvēršanai.

## Gaidīšana, līdz lietotājs veic darbību

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Apstiprināt'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` izsauc `done()`, lai norādītu uz apstiprinājumu, un atgriež `true`. Aizsegas, aizvēršanas pogas, `Esc` vai pārtraukšanas signāla gadījumā tiek atgriezts `false`. Aizveroties, vispirms tiek atinstalēts saturs un atjaunots iepriekšējais fokuss, pēc tam beidzas gaidīšana.

## Uznirstošo logu un rezultātu pārvaldība

- `boxDialog(render, cls, dom?)` atgriež `[result, close]`. Izsaucot `done(value)`, darbība tiek pabeigta un tiek atgriezts lietojumprogrammas rezultāts; izsaucot `close()`, `await result` atgriež `false`.
- `boxScope(dialog)` atgriež `[open, dismiss]`. Izmantojot `await open(...args)`, gaidiet rezultātu. Kad piesaistītā lapa tiek atinstalēta, izsauciet `dismiss()`, lai aizvērtu tikai šīs lapas atvērtos uznirstošos logus; jau iesniegtās lietojumprogrammas darbības turpinās.

## Pašrocīga aizvēršanas kontrole

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Norāžu saturs')
  $add(card, title)
  return () => {}
})
```

## Parametru apraksts

- Pēc noklusējuma tiek eksportēts `Box(render, dom?, cls?, onClose?, closable?)`, kas atgriež manuālas aizvēršanas funkciju `close()`.
- render(card, boxClose): pievieno uznirstošā loga saturu un var atgriezt tīrīšanas slēdzi
- dom: pievieno mērķa konteinerim, pēc noklusējuma izmanto `$root()`
- `cls`: papildu klases nosaukums, kas tiek pievienots saknes mezglam `.Box` (piemēram, `Wide` — plata uznirstošā loga klase)
- atgriezeniskā saite, kas tiek izsaukta pēc uznirstošā loga aizvēršanas
- `closable`: vai atļaut aizvēršanu no aizkara, aizvēršanas pogas un taustiņa `Esc`; noklusējuma vērtība ir `true`
