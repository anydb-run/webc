# Kichaguzi cha Kushuka cha Kioo cha Kimiminika

Kido la kichaguzi cha kushuka kinachoangusha kwa kioo cha kung'aa, kilichobuniwa kwa funksi safi; kinachuwa kusasisha kwa dinamikali maandishi ya chaguo wakati wa uendeshaji, kubadilisha kwa vitufe vya mwelekeo vya kibodi, na kufungwa kwa kubonyezwa nje.

## Mambo muhimu ya kuunganisha

Kila kipengele kiashiriwe kwa `[value, label, meta?]`. Baada ya mtumiaji kuchagua, `onChange(value)` huzinduliwa. Programu inapoitisha `setVal(value)`, kwa kawaida husasisha kimyakimya; ikihitaji kuratibu taarifa, itisha `setVal(value, true)`. `init(opt_li, val?)` husasisha chaguo na thamani iliyochaguliwa kwa pamoja; ikiwa thamani haijatolewa, chaguo bado halali hubaki, vinginevyo kipengele cha kwanza huchaguliwa. Wakati wa kuondoa, itisha `unmount()`.

## Mifano ya Matumizi

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Vigezo na Thamani Zinazorudishwa

- `dom`：nodi mwenyeji ya kuunganisha
- `opt_li`: Orodha ya tupu za chaguo `[[value, label, meta?], ...]`, `meta` ni maandishi ya msaado yaliyopunguzwa msisitizo upande wa kulia, kama idadi ya vipindi, yakiwa na tarakimu zenye upana sawa
- `val`：thamani iliyochaguliwa chini ya kawaida
- Node ya chaguo inayoiba `data-val` (thamani), `.OptTxt` (maandishi) na `.OptMeta` ya hiari (maandishi ya msaado), ili kurahisisha uundaji upya kupitia DOM baada ya kunakili
- `onChange(val)`：kazi ya kurudisha mrejesho wakati chaguo linapobadilika
- `Select(dom, onChange?)` hurejesha `{ init, setVal, getVal, unmount }`. `getVal()` haisoma thamani ya sasa, na `init` haizindui `onChange`.
