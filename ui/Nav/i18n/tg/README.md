# Панели навиатсионии шаффофи шиноварӣ болоӣ

Тасмаи навигатсионии дуслотии шаффофу беҳошия, ки токенҳои тарҳи `Lg` — `--w-max` ва `--pad-x` — ро истифода мебарад ва бо муҳтавои поёнӣ аз чапу рост ҳамтараф аст; ҳангоми ба поён ҳаракат кардани контейнери скролл худкор ҷамъ мешавад ва ҳангоми ба боло ҳаракат кардан пайдо мешавад, инчунин `[onNav, navEmit]`-ро дар асоси `rx.hook(true)` содир мекунад, то барои ҳамоҳангсозии тамоми саҳифа бо ҳолатҳои беруна аз қабили `--nav-top` хизмат кунад.

## Мисоли истифода

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметрҳо ва содирот

- Содири пешфарз `Nav(dom, scroll_view, onState)`: слотҳои чапу ростро васл мекунад ва ба пинҳоншавӣ/пайдошавии ҳангоми скролл гӯш медиҳад ва `[left, right, unmount]`-ро бармегардонад.
- Содири номгузорӣшуда `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: гиреҳи навигатсионии мавҷударо васл карда, огоҳии ҳолати пинҳоншавӣ/пайдошавиро мубодила мекунад.
