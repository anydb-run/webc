# Globale kommandopaneel-soekkomponent

'n Ronde, melkglas-agtige soekknoppie saam met 'n opspringende filterpaneel, met ondersteuning vir `/`- en `Cmd+K`-kortpadtoetse, op- en afkies met die sleutelbord en 'n aanpasbare uitleg vir mobiele sagtewaretoetseborde.

## Gebruiksvoorbeeld

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopieer komponent met een klik', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameters en uitvoer

- Die verstekuitvoer `Search(dom, listGet, pop_dom, onPick)`: koppel die soekknoppie en globale kortpadtoetse, en gee `unmount()` terug
- Die benoemde uitvoer `searchOpen(pop_dom, listGet, onPick, onClose)`: open die soekpaneel direk en gee die sluitfunksie terug
- `listGet`: ondersteun 'n array of 'n sinchroniese/asynchroniese funksie wat 'n `[name, brief, href?]`-lys teruggee
