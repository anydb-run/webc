# Läpinäkyvä kelluva kattoon kiinnittyvä navigointipalkki

Läpinäkyvä, reunukseton kaksipuolisilla pistorasioilla varustettu navigointipalkki, joka jakaa `Lg`-asettelutunnisteet `--w-max` ja `--pad-x` ja kohdistuu alapuolisen sisällön kanssa vasemmalta ja oikealta; tukee automaattista piiloutumista vierityssäiliön vierittyessä alaspäin ja palautumista näkyviin ylöspäin vieritettäessä, ja tuottaa `rx.hook(true)`-pohjaisen `[onNav, navEmit]`-parin koko sivun yhteistoimintaan `--nav-top`- ja muiden ulkoisten tilojen kanssa.

## Käyttöesimerkki

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrit ja vienti

- Oletusvienti `Nav(dom, scroll_view, onState)`: liittää vasemman ja oikean pistorasian sekä vierityksen näkyvyyskuuntelun, palauttaa `[left, right, unmount]`
- Nimetty vienti `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: sitoo olemassa olevan navigointisolmun ja jakaa näkyvyystilan ilmoitukset
