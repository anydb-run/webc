# Navigační časová osa s kartami dat srovanými podle let

Navigační přichycená časová osa podle let pro seznamy blogových článků a verzí; na stolním počítači se zobrazuje jako kapalně skleněné karty bez vnějšího stínu s výběrovým rámečkem `3px double`, na mobilním zařízení (`<= 860px`) se automaticky sbalí do vodorovné přichycené posuvné lišty s plnou archivační zásuvkou `Side`; podporuje renderování CSR i statickou hydrataci SSG.

## Příklad použití

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Vydání enginu', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progresivní hydratace statického DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametry a exporty

- Výchozí export `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: vrací `{ setGroups, setActive, setTitle, unmount }`
- Namenoovaný export `timelineHydrate(root, pop_dom, onPick)`: na mobilním zařízení vycentruje zvýrazněnou kartu a připojí archivační zásuvku k spouštěcímu tlačítku; vrací funkci pro odinstalaci
