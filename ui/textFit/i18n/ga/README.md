# Idirbheartú Mhéid Chló an Téacs

Úsáideann sé tomhas ganbháis thar a gcéile agus briseadh línte de phleanáil dinimiciúil chun méid an chló is cobhsaí a ríomh go huathoibríach, a oireann le leithead an choimeádáin, gan aon athchuinge ar an DOM.

## Pointe Príomha Ullmhaithe

Easpórtáil bhreis: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Filloir `[sync, stop]`. Nuair a thugtar `prop`, scríobhtar an t-athróg CSS a shonáitear (mar shampla `'--hero-size'`); nuair a fhágtar ar shiúl, scríobhtar i `fontSize` go díreach.

Ríomhtar an comhartha láithreach ag an mbuanú, agus déanann sé athúsáid as `watchLayout` ó `dom/resize.js` chun `ResizeObserver`, `document.fonts.ready` agus `loadingdone` a rathadh ag an am céanna; tar éis an téacs nó an teanga a athrú, glaotar ar `sync()` chun nuashonrú a dhéanamh. Cuirtear an nuashonrú ar foshuighiú má bhfuil an ábhar folamh nó má tá leithead na coimeáige cothrom le `0`. Nuair a ghlaochfar ar `stop()`, dhíchomhshaítear na breathnaitheoirí agus scriostar na stíleanna inlín nó na hathruga a scríobhadh.

Buaic-pointe algairm an-ghlan `ui/textFit/fit.js` — gan brath ar an DOM; is féidir é a iompórtáil go neamhspleách agus athúsáid a dhéanamh le linn tástála nó tógála.

## Samplaí Úsáide

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Deimhnigh láimhe tar éis athrú ar an téacs
sync()
// Glanadh ag nochtadh
stop()
```

## Paraiméadars agus Luach Filloir

- `el`: an codán téacs ar gá méid chló idirbheartaigh a sholáthair dó
- `min_size = 16`: an méid chló is lú (px)
- `max_size = 26`: an méid chló is mó (px)
- `prop = ''`: ainm an athróg CSS sprioc; má tá sé folamh, scríobhtar isteach i `el.style.fontSize`
- `max_lines = 4`: líon mórán línte a cheadaítear
- Filloir `[sync, stop]`: feidhm athríomha láimhe agus feidhm glantacháin atá in-athchuradh
