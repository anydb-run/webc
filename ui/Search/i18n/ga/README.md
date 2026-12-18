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

// Modh 2: in comhábhladh le $i18n chun an fheidhm luchtaithe is déanaí a sheoladh go gníomhach (éifeachtach láithreach fad a bhfuil an painéal ar oscailt)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Paraiméadair agus aschur

- Onnmhairt réamhshocraithe `Search(dom, source, pop_dom, onPick)`: nascann sé cnaipe cuardaigh agus gearrghnóthaí uilechoiteanna, agus tugann sé ar ais `[setList, unmount]`; glacann `setList(nextSource)` leis an bhfeidhm luchtaithe freisin
- Onnmhairt ainmnithe `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: oscailtear an painéal cuardaigh go díreach agus tugtar ar ais an fheidhm dúntha
- `source(lang)`: feidhm luchtaithe a thugann ar ais liosta `[name, brief, href?]` nó Promise; athghlaofar go huathoibríoch í nuair a athraítear an teanga
