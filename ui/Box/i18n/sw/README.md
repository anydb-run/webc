# Dirisha la pop-up la modal (linasaidia maski, kitufe cha kufunga na kufunga kwa Esc)

Dirisha linaonekana katikati, na maudhui ya kadi yanaweza kubinafsishwa. Bofya kitufe cha duara cha kufunga kilicho chini ya kadi au jopo la uviringishaji ili kulifunga. Wakati madirisha mengi yamejizzwa, kubonyeza `Esc` hufunga tu lile la juu kabisa.

## Kadi iliyojengwa ndani

Ita `boxCard(cls?)` kuunda kadi yenye mwonekano unaoshiriki na dirisha. Tumia `$add(dom, card)` kuiingiza kwenye ukurasa; maudhui huwekwa na mteja. Kadi iliyojengwa ndani haina jopo la uviringishaji, kitufe cha kufunga wala usikilizaji wa kibodi, hivyo inafaa kwa mapitio ya fomu.

## Madirisha yaliyohusishwa tayari

- [Confirm](https://webc.site/zh/ui/Confirm) husubiri uthibitisho wa mtumiaji kupitia `await Confirm(kichwa, maelezo)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) huonyesha hati ya Markdown kupitia `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) huanzisha usimamizi wa akaunti na, baada ya kuandikishia njia za kuingia kama inavyohitajika, huiita moja kwa moja `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) hutumia `const [, open] = init(load, submit)`, kisha huiita `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) na [Search](https://webc.site/zh/ui/Search) hutoa `i18nOpen` na `searchOpen` mtawalia; baada ya kuziita, zinarejesha utendaji wa kufunga kwa mikono.

## Kusubiri hatua ya mtumiaji

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Thibitisha'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` huiita `done()` kuonyesha kuwa imepita, na hurudisha `true`. Jopo la uviringishaji, kitufe cha kufunga, `Esc` au ishara ya kughairi vyote hurudisha `false`. Wakati wa kufunga, maudhui huontolewa kwanza, mkao wa awali hurejeshwa, na hatimaye kusubiri kunamalizwa.

## Kusimamia madirisha na matokeo

- `boxDialog(render, cls, dom?)` hurudisha `[result, close]`. Kuita `done(value)` hukamilisha na kurudisha matokeo ya kibiashara; kuita `close()` wakati wa kufunga hufanya `await result` irudishe `false`.
- `boxScope(dialog)` hurudisha `[open, dismiss]`. `await open(...args)` husubiri matokeo. Wakati ukurasa unaohusika unafutwa, kuita `dismiss()` hufunga tu madirisha yaliyofunguliwa kwenye ukurasa huo; shughuli za kibiashara zilizowasilishwa zinaendelea kutekelezwa.

## Kudhibiti kufunga mwenyewe

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Maudhui ya taarifa')
  $add(card, title)
  return () => {}
})
```

## Maelezo ya vigezo

- `Box(render, dom?, cls?, onClose?, closable?)` inayotolewa kama chaguo-msingi hurudisha utendaji wa kufunga kwa mikono `close()`.
- `render(card, boxClose)`：huunganisha maudhui ya dirisha la pop-up na inaweza kurejesha funikio la usafishaji
- `dom`：kifuatidio cha lengo cha kuunganisha, kwa chaguo-msingi hutumia `$root()`
- `cls`：majina ya ziada ya darasa yanayounganishwa kwenye nodi ya mizizi `.Box`（kama `Wide` kwa dirisha pana）
- `onClose`：kuita ya taarifa baada ya dirisha la pop-up kufungwa
- `closable`: Ikiwa inaruhusu kufunga kwa kubofya kioo cha kufunika, kitufe cha kufunga na `Esc`; chaguo-msingi ni `true`
