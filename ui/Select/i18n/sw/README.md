# Kichaguzi cha Kushuka cha Kioo cha Kimiminika

Kido la kichaguzi cha kushuka kinachoangusha kwa kioo cha kung'aa, kilichobuniwa kwa funksi safi; kinachuwa kusasisha kwa dinamikali maandishi ya chaguo wakati wa uendeshaji, kubadilisha kwa vitufe vya mwelekeo vya kibodi, na kufungwa kwa kubonyezwa nje.

## Mifano ya Matumizi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Vigezo na Thamani Zinazorudishwa

- `dom`：nodi mwenyeji ya kuunganisha
- `opt_li`：orodha ya chaguo, inayounga mkono mfululizo wa mifuatano au mfululizo wa pande mbili wa `[value, label]`
- `val`：thamani iliyochaguliwa chini ya kawaida
- `onChange(val)`：kazi ya kurudisha mrejesho wakati chaguo linapobadilika
- Inarejesha `{ setVal, getVal, setOpts, unmount }`: kuweka thamani, kupata thamani, kusasisha chaguo kwa dinamikali na funksi ya kufuta na kusafisha
