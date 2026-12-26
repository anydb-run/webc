# Dritarja modale (mbështet maskën, butonin e mbylljes dhe mbylljen me Esc)

Dritarja pop-up shfaqet në qendër, me përmbajtje kartë të personalizueshme. Ajo mbyllet duke klikuar butonin rrumbullak të mbylljes nën kartë ose mbi mbulesën. Kur mbivendosen disa dritare pop-up, shtypja e `Esc` mbyll vetëm atë më sipër.

## Kartë e ngulitur

Thirrja e `boxCard(cls?)` krijon një kartë me pamjen e njëjtë si dritarja pop-up. Përdorni `$add(dom, card)` për ta futur në faqe; përmbajtja ngarkohet nga thirrësi. Kartat e ngulura nuk kanë mbulesë, buton mbylljeje as monitorim të tastierës, ndaj janë të përshtatshme për parashikim formularësh.

## Dritare pop-up të lidhura

- [Confirm](https://webc.site/zh/ui/Confirm) pret konfirmimin e përdoruesit me `await Confirm(titulli, përshkrimi)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) shfaq një dokument Markdown me `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializon menaxhimin e llogarive dhe, pasi regjistrohen mënyrat e hyrjes sipas nevojës, thirret drejtpërdrejt `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) përdor `const [, open] = init(load, submit)` dhe më pas thirret `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) dhe [Search](https://webc.site/zh/ui/Search) ofrojnë përkatësisht `i18nOpen` dhe `searchOpen`; pas thirrjes kthejnë një funksion mbylljeje manuale.

## Prerja e veprimit të përdoruesit

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Konfirmo'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – thirrja e `done()` tregon pranimën dhe kthen `true`. Mbulesa, butoni i mbylljes, `Esc` ose sinjali i ndërprerjes kthejnë `false`. Gjatë mbylljes, përmbajtja çinstalohet fillimisht, fokusi fillestar rivendoset dhe më pas përfundohet pritja.

## Menaxhimi i dritareve pop-up dhe i rezultateve

- `boxDialog(render, cls, dom?)` kthen `[result, close]`. Thirrja e `done(value)` përfundon procesin dhe kthen rezultatin e biznesit; kur thirret `close()`, `await result` kthen `false`.
- `boxScope(dialog)` kthen `[open, dismiss]`. `await open(...args)` pret rezultatin. Kur faqja përkatëse çinstalohet, thirrja e `dismiss()` mbyll vetëm dritaret pop-up të hapura në atë faqe, ndërsa veprimet e biznesit të dërguara tashmë vazhdojnë të ekzekutohen.

## Kontrolli manual i mbylljes

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Përmbajtja e njoftimit')
  $add(card, title)
  return () => {}
})
```

## Përshkrimi i parametrave

- Eksporti parazgjedhor `Box(render, dom?, cls?, onClose?, closable?)` kthen funksionin manual të mbylljes `close()`.
- `render(card, boxClose)`：Ngarkon përmbajtjen e dritares pop-up dhe mund të kthejë një funksion pastrimi
- `dom`：Kontejneri ku ngarkohet, me `$root()` si zgjedhje parazgjedhje
- Klasa shtesë që i shtohet nyjës rrënjë `.Box` (p.sh. `Wide` për një dritare pop-up të gjerë)
- Kthimi i njoftimit pas mbylljes së dritares pop-up
- `closable`: a lejohet mbyllja përmes mbulesës, butonit të mbylljes dhe tastit `Esc`; vlera parazgjedhje është `true`
