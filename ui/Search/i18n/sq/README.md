# Komponenta e kërkimit në panelin e komandave globale

Butoni rrumbullakët i kërkimit me efekt xhami të turbullt, shoqëruar nga një panel pop-up filtrimesh; mbështet shkurtesat `/` dhe `Cmd+K`, përzgjedhjen me shigjetat lart-poshtë të tastierës dhe përshtatjen automatike me tastierën virtuale në pajisjet mobile.

## Shembull përdorimi

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopjoje komponentin me një klikim', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrat dhe eksportet

- Eksporti parazgjedhur `Search(dom, listGet, pop_dom, onPick)`: ngarkon butonin e kërkimit dhe shkurtesat globale, kthen `unmount()`
- Eksporti me emër `searchOpen(pop_dom, listGet, onPick, onClose)`: hap direkt panelin e kërkimit dhe kthen funksionin për mbyllje
- `listGet`: mbështet vektorë ose funksione sinkrone/asinkrone që kthejnë një listë në formën `[name, brief, href?]`
