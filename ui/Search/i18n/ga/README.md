# Comhpháirt chuardaigh do phainéal ordaithe uileghabhach

Deilbhín cuardaigh cruinn gloine mhaol in éineacht le painéal scagtha pop-up, ag tacú le gearrghnéasanna méarchláir `/` agus `Cmd+K`, ag nuashonrú foinse sonraí an chuardaigh go huathoibríoch gan athnuachan nuair a athraítear an teanga, ag roghnú in airc/íochtar ar an méarchlár agus leagan amach coigeartaitheach don mhéarchlár bog ar ghléas soghluaiste.

## Sampla úsáide

```js
// Modh 1: cuir isteach luchtaitheoir liosta (lang) => …, nuashonraítear na sonraí go huathoibríoch gan athnuachan nuair a athraítear an teanga
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Modh 2: in éineacht le $i18n, seol an liosta is déanaí go gníomhach (éifeachtach láithreach fad is atá an painéal oscailte)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Paraiméadair agus aschur

- Aschur réamhshocraithe `Search(dom, source, pop_dom, onPick)`: nascann deilbhín an chuardaigh agus gearrghnéasanna domhanda, agus tugann `[setList, unmount]` ar ais
- Aschur ainmnithe `searchOpen(pop_dom, source, onPick, onClose)`: oscailtear painéal an chuardaigh go díreach agus tugtar feidhm dúntha ar ais
- `source`: glacann le tairiseach `[name, brief, href?]` nó le feidhm luchtaithe dinimiciúil `(lang) => list | Promise<list>`
