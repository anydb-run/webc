# Deursigtige zwevende plafonnavigasiebalk

'n Deursigtige, raamlose dubbelkantige sleuf-navigasiebalk wat die `Lg`-uitlegtoekenners `--w-max` en `--pad-x` deel en met die inhoud daaronder links en regs belyn is, met ondersteuning vir outomatiese intrekking by afrol en verskyning by oprol van die rolkothouer, en eksporteer `[onNav, navEmit]` op grond van `rx.hook(true)` om eksterne toestande soos `--nav-top` oor die hele bladsy te koördineer.

## Aansluitpunte

`dom` word gebruik om die navigasie te huisves, terwyl `scroll_view` die houer is waar skrolwerklik plaasvind. Hang die linker- en regterinhoud onderskeidelik aan die twee teruggegee nodusse. Die opsionele `onState(hidden, floated)` ontvang sigbaarheids- en zweeftoestande. Wanneer die bladsy ontlas word, skoon onderskeidelik die subkomponente, eksterne intekeninge en navigasie.

## Gebruiksvoorbeeld

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameters en eksporte

- Standaard-eksport `Nav(dom, scroll_view, onState)`: koppel die linker- en regtersleuvas en die rolgebaseerde sigbaarheidsafluisteraar, en gee `[left, right, unmount]` terug.
- Genaamde eksporte `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: koppel bestaande navigasieknope en deel sigbaarheidsveranderingskennisgewings.
