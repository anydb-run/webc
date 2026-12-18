# Kijenzi nururi cha vidokezo vya mabonge yanayoelea katika hali ya kioo

Huunganisha mabonge ya vidokezo yanayoelea katika mwelekeo wanne—juu, chini, kushoto na kulia—kuzunguka kipengele kinachozindua, yakionekana taratibu wakati wa kutulia juu yake, kufokuswa, au kufunguliwa kwa kudhibitiwa.

## Mfano wa matumizi

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi mwenyeji ya kuunganisha kijenzi
- `triggerRender(trig)`: huunganisha maudhui ya eneo la kuzindua na inaweza kurudisha utendaji wa sifisho
- `popRender(tip)`: huunganisha maudhui ya bonge na inaweza kurudisha utendaji wa sifisho
- `pos`: mwelekeo wa kutokea, unasaidia `'top'`, `'bottom'`, `'left'`, `'right'`; thamani chaguo-msingi ni `'top'`
- `cls`: jina la ziada la kategoria linaloongezwa kwenye nodi mkuu
- Hurudisha `[setOpen, unmount]`: `setOpen(open, extra_cls)` hutumiwa kufungua au kufunga kwa kudhibitiwa na kuongeza kategoria za hali (kama `'Done'`), huku `unmount()` ikitumiwa kuondoa na kufanya sifisho
