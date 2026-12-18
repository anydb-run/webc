# Шәфәф, асып торган, өскә ябышкан навигация панеле

Ике якта слотлары булган үтә күренмәле, чиксез навигация панеле `Lg` урнаштыруының `--w-max` һәм `--pad-x` токеннарын уртак кулланып, астагы эчтәлек белән сул һәм уң кырлар буенча тигезләнә; скролл контейнерында аска сөрүгәндә автоматик рәвештә җыела, өскә сөрүгәндә калкып чыга, шулай ук бөтен бит буенча `--nav-top` кебек тышкы халәтләрне бәйләү өчен `rx.hook(true)` нигезендәге `[onNav, navEmit]` экспортлый

## Куллану мисалы

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметрлар һәм экспортлар

- Килешү буенча экспорт `Nav(dom, scroll_view, onState)`: сул һәм уң слотларны урнаштыра, скролллау буенча күренү/яшерүне күзәтә һәм `[left, right, unmount]` кайтара
- Исемле экспортлар `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: бар навигация төеннәрен бәйли һәм күренү/яшерү халәте турындагы белдерүләрне уртаклаша
