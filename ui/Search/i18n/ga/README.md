# Comhpháirt chuardaigh do phainéal ordaithe uileghabhach

Cnaipe cuardaigh cruinn gloine doiléir le painéal scagtha pop-up, ag tacú le gearrghnéithe `/` agus `Cmd+K`, roghnú suas-síos le méarchlár, agus leagan amach oibritheach do mhéarchlár bog ar ghlaes soghluaiste.

## Sampla úsáide

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Cóipeáil an chomhpháirte le haon chliceáil', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Paraiméadair agus aschur

- Aschur réamhshocraithe `Search(dom, listGet, pop_dom, onPick)`: ceanglaíonn an cnaipe cuardaigh agus na gearrghnéithe uileghabhacha; aisghabhann sé `unmount()`
- Aschur ainmnithe `searchOpen(pop_dom, listGet, onPick, onClose)`: osclaíonn an painéal cuardaigh go díreach agus aisghabhann sé feidhm dhúnaithe
- `listGet`: feidhm chomhuaineach/néarchomhuaineach a ghlacann le heagar nó a aisghabhann liosta `[name, brief, href?]`
