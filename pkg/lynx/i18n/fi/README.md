# @webc.site/lynx

React-vapaa [Lynx](https://lynxjs.org/), jonka alustava Element PAPI -kapselointi ja kaksisuuntaisen säikeen monikielinen siltauskirjasto.

Tarjoaa solmunprimitiivit, joiden signaatti on sama kuin [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), jolloin sama komponenttikoodi voidaan kääntää suoraan tiedostoksi `main.lynx.bundle` ilman runtimes-kehystä.

## Käyttö

Esimerkki on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Liitä alustanvälinen laskurinäyttö Lynx-sivun juurisolmuun
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Pääsäie ja taustasäie voivat käynnistyksen yhteydessä liittyä vastaavasti kohteisiin `mtsI18nBind`, `btsI18nBind` ja `eventDispatch` suorittaakseen renderöinnin ja lataamalla sisällön tarpeen mukaan.

```js
globalThis.__webcEvent = eventDispatch
```

## Rajapinnat

### Solmu- ja tapahtumaprimitiivit

Oletuslähtö vie ulos Web-versiota vastaavan primitiivien joukon:

- Solmujen luonti: `$new`, `$div`, `$b`, `$span`, `$a` (vastaa kohteita `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ja `$root()`
- Solmujen päivittäminen: `$txt(el, text)` (ylläpitää sisäisesti `WeakMap`-tietorakenteella kohteita `__CreateText` ja `__CreateRawText` sekä yhdistää ne mikrotehtävien päivitykseen), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Tapahtumamekanismi: `$on(el, evt, fn)` käyttää monikanavointia `__AddEvent`-toiminnon avulla tunnuksen ja takaisinkutsujen joukon perusteella (kääntää `click`-tapahtuman `tap`-tapahtumaksi); `eventDispatch(token, evt_data)` välittää rekisteröityjen takaisinkutsujen käynnistyksen globaalista lähtöpisteestä
- Paikallistamisyhteensopivuus: `$esc()` palauttaa tyhjän irrotustoiminnon, joten sovellus voi kutsua sitä ehdottomasti

### Sivun elinkaari ja päivitys

Tuo tiedostosta `@webc.site/lynx/page.js`:

- `pageInit(page)`: tallentaa sivun juurisolmun `PAGE`-tunnisteen sekä `__GetElementUniqueID`-tunnisteen
- `renderFlagSet(flag)`: merkitsee, onko sivu ensimmäisen ruudun synkronisen renderöinnin vaiheessa; tällöin mikrotehtävien päivityksiä ei ladata ylimääräisesti
- `flushSchedule()` / `flushNow()`: yhdistää useat DOM-primitiivien muutokset mikrotehtäväksi ja kutsuu yhtenäisesti `__FlushElementTree`-toimintoa

### Kaksisuuntaisen säikeen kielipakettien siltaus

Tuo tiedostosta `@webc.site/lynx/bridge.js` (vakiot `MSG_I18N_LOAD` ja `MSG_I18N_DATA` määritellään tiedostossa `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: kuuntelee pääsäiellä tapahtumaa `webc:i18n:data`, kirjoittaa vastaanotetun kielipaketin ajoaikamuistiin ja käynnistää sivun päivityksen
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: kuuntelee taustasäiellä tapahtumaa `webc:i18n:load`, pyytää `lang_map`-määrittelyn mukaisen tiivistetyn JSON-paketin ja lähettää sen takaisin pääsäielle

### clipWrite

Tuo tiedostosta `@webc.site/lynx/clip.js` ja kirjoita leikepöytään sisältöä komennolla `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Tuo tiedostosta `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: määrittää `scroll-view`-komponentin vierityssuunnan ja piilottaa järjestelmän vierityspalkit, kuuntelee tapahtumia `scroll` ja `contentsizechanged` synkronoidakseen liukusäätimen sijainnin ja näkyvyyden sekä palauttaa `[sync, unmount]`
