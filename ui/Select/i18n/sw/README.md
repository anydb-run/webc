# Kichaguzi cha Kushuka cha Kioo cha Kimiminika

Kido la kichaguzi cha kushuka kinachoangusha kwa kioo cha kung'aa, kilichobuniwa kwa funksi safi; kinachuwa kusasisha kwa dinamikali maandishi ya chaguo wakati wa uendeshaji, kubadilisha kwa vitufe vya mwelekeo vya kibodi, na kufungwa kwa kubonyezwa nje.

## Mifano ya Matumizi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Vigezo na Thamani Zinazorudishwa

- `dom`：nodi mwenyeji ya kuunganisha
- `opt_li`: Orodha ya tupu za chaguo `[[value, label, meta?], ...]`, `meta` ni maandishi ya msaado yaliyopunguzwa msisitizo upande wa kulia, kama idadi ya vipindi, yakiwa na tarakimu zenye upana sawa
- `val`：thamani iliyochaguliwa chini ya kawaida
- Node ya chaguo inayoiba `data-val` (thamani), `.OptTxt` (maandishi) na `.OptMeta` ya hiari (maandishi ya msaado), ili kurahisisha uundaji upya kupitia DOM baada ya kunakili
- `onChange(val)`：kazi ya kurudisha mrejesho wakati chaguo linapobadilika
- Inarejesha `{ setVal, getVal, setOpts, unmount }`: kuweka thamani, kupata thamani, kusasisha chaguo kwa dinamikali na funksi ya kufuta na kusafisha
