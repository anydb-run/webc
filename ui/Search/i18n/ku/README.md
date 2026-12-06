# Pêkhateya lêgerînê ya panela fermanan a giştî

Bişkojka lêgerînê ya dorhêlî ya ji camê şil e, bi paneleke hilbijartinê ya vedibe re tê bikaranîn; piştgirî dide kurtkeyên `/` û `Cmd+K`, hilbijartina bi jor û jêr a klavyeyê, û veavakirina adaptîf a klavyeya nermalavî ya li ser mobîlan.

## Mînaka bikaranînê

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Pêkhateya kopiyê ya bi yek klîkê', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametre û derxistin

- Derketina standard `Search(dom, listGet, pop_dom, onPick)`: bişkojka lêgerînê û kurtkeyên giştî girêdide, `unmount()` vedigere
- Derketina bi nav `searchOpen(pop_dom, listGet, onPick, onClose)`: rasterast panela lêgerînê vedike û fonksiyona girtinê vedigere
- `listGet`: piştgirî dide rêze an jî fonksiyoneke hevaheng/nehaheng ku lîsteya `[name, brief, href?]` vedigere
