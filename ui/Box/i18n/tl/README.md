# Modal pop-up (suporta sa mask, close button, at pagsara gamit ang Esc)

Ang pop-up ay ipinapakita sa gitna, at maaaring i-customize ang nilalaman ng card. I-click ang bilog na close button sa ilalim ng card o ang overlay para isara ito. Kapag magkakapatong ang maraming pop-up, ang pagpindot sa `Esc` ay nagsasara lamang sa pinakamataas na pop-up.

## Naka-embed na card

Tawagin ang `boxCard(cls?)` para lumikha ng card na may parehong itsura sa pop-up. Gamitin ang `$add(dom, card)` para i-insert ito sa page; ang nilalaman ay i-ma-mount ng tumatawag. Ang mga naka-embed na card ay walang overlay, close button, o keyboard listener, kaya angkop ang mga ito para sa preview ng form.

## Mga pop-up na naka-bind na

- [Confirm](https://webc.site/zh/ui/Confirm) Maghintay ng kumpirmasyon mula sa user sa pamamagitan ng `await Confirm(pamagat, paliwanag)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) Ipakita ang Markdown document sa pamamagitan ng `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) Pagkatapos i-initialize ang account management at i-set up ang mga paraan ng pagpaparehistro at pag-log in ayon sa kailangan, direktang tawagin ang `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) Gamitin ang `const [, open] = init(load, submit)`, pagkatapos ay tawagin ang `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) at [Search](https://webc.site/zh/ui/Search) ay nagbibigay ng `i18nOpen` at `searchOpen` ayon sa pagkakasunod-sunod; pagkatapos tawagin, ibinabalik nito ang function para sa manu-manong pagsasara.

## Maghintay ng aksyon mula sa user

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Kumpirmahin'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

Kapag tinawag ang `boxOpen(render, cls, signal?, dom?)` at ipinasa ang `done()` para ipahiwatig na naaprubahan, nagbabalik ito ng `true`. Kung dahil sa overlay, close button, Esc, o cancellation signal, nagbabalik ito ng `false`. Kapag isinasara, uunahing i-unmount ang nilalaman at ibalik ang orihinal na focus bago tapusin ang paghihintay.

## Pamahalaan ang mga pop-up at resulta

- Ang `boxDialog(render, cls, dom?)` ay nagbabalik ng `[result, close]`. Tawagin ang `done(value)` para makumpleto at ibalik ang resulta ng negosyo; kapag tinawag ang `close()` para isara, ang `await result` ay magbabalik ng `false`.
- Ang `boxScope(dialog)` ay nagbabalik ng `[open, dismiss]`. Gamitin ang `await open(...args)` para maghintay ng resulta. Kapag ini-unmount na ang page kung saan ito kabilang, tawagin ang `dismiss()` para isara lamang ang pop-up na binuksan sa page na iyon; ang mga naisumite nang operasyon sa negosyo ay magpapatuloy.

## Kontrolin ang pagsasara nang manu-mano

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Nilalaman ng pahiwatig')
  $add(card, title)
  return () => {}
})
```

## Paliwanag ng mga parameter

- Ang default export na `Box(render, dom?, cls?, onClose?, closable?)` ay nagbabalik ng manu-manong close function na `close()`.
- `render(card, boxClose)`：I-mount ang content ng popup at maaaring mag-return ng cleanup closure
- `dom`：Target container para sa mounting, default na ginagamit ang `$root()`
- Karagdagang class name na idinaragdag sa root node na `.Box` (hal. `Wide` para sa malapad na pop-up)
- `onClose`：Callback para sa notification pagkatapos magsara ang popup
- `closable`: Kung pinapayagan ang pagsara sa pamamagitan ng mask, close button, at `Esc`, default ay `true`
