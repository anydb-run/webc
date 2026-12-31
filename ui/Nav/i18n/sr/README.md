# Providna lebdeća navigaciona traka fiksirana na vrhu

Прозирна трака за навигацију са слотовима са обе стране, без оквира, дели `Lg` токене распореда `--w-max` и `--pad-x` и поравната је с леве и десне стране са садржајем испод; подржава аутоматско склапање при скроловању надоле и појављивање при скроловању нагоре у оквиру скролујућег контејнера, и извози `[onNav, navEmit]` засноване на `rx.hook(true)` за повезивање са спољним стањима као што је `--nav-top` на нивоу целе странице.

## Кључне тачке интеграције

`dom` служи за смештање навигације, док је `scroll_view` контејнер у којем се заправо одвија померање. Садржај са леве и десне стране прикачите на два враћена чвора. Опционални `onState(hidden, floated)` прима стања приказивања/скривања и плутања. При уклањању странице одвојено очистите подкомпоненте, спољашње претплате и навигацију.

## Primer korišćenja

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметри и извози

- Подразумевано се извози `Nav(dom, scroll_view, onState)`: монтира леви и десни слот и прати скроловање ради приказивања/скривања, враћа `[left, right, unmount]`
- Именовани извози `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: повезују постојеће навигационе чворове и деле обавештења о стању приказивања/скривања
