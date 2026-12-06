# Chaguzi Nyepesi Asili ya Orodha Inayoshuka

Kidhibiti nyepesi cha orodha inayoshuka kinachotumia `select` asili iliyo wazi na kuichanganya na lebo zenye mwonekano wa kioo usio na rangi, hikiwa na uzoefu asili wa kufunguka kwenye kompyuta na vifaa vya mkononi.

## Mifano ya Matumizi

```js
const [setVal, getVal, unmount] = Select(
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
- Inarudisha `[setVal, getVal, unmount]`：kazi za kuweka thamani, kupata thamani na kufuta na kufanya usafi
