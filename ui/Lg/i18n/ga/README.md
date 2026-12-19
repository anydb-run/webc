# Bunmhionsamh gloine leachtach agus comharthaí dearaidh

Soláthraítear teidil athróg CSS `:root` aonfhoirmeacha don amharc agus don leagan amach ar fud an tsuímh, chomh maith leis an rang dromchla gloine leachtach leaththrédhearcach `.Lg`, rud a ligeann don óstach na hathróga a fhorscríobh chun téama agus leithead an leathanaigh a shaincheapadh le haon chliceáil.

## Príomhphointí nascailte

Ag an iontráil chomhpháirte aon ghloine, allmhairigh `./ui/Lg/_.js`. Cuir an rang `Lg` go díreach leis an gcomhpháirt, nó tagraigh do na hathróga a leanas i stíleanna na comhpháirte. Ba cheart sáraíochtaí téama a chur ar an gcomhpháirt chomhfhreagrach; ní gá aiseolas JavaScript a chlárú.

## Sampla úsáide

```js
const panel = $div('Lg')
```

## Deilbhíní coiteanna

Úsáid `mask-image` chun tagairt a dhéanamh do `--ico-chevron` (saighead chevron), `--ico-check` (síneadh) nó `--ico-clear` (glanadh ciorclach), agus `currentColor` chun dath an téacs a leanúint. Is é an treo deas an réamhshocru don tsaighead chevron. Cuir `scale var(--ico-forward-x) 1` chun glacadh le dul ar aghaidh, agus `scale var(--ico-back-x) 1` chun glacadh le filleadh. Leanann treo an chomhpháirte is gaire a bhfuil `dir="rtl"` nó `dir="ltr"` air.

## Táscairí agus stíleanna ionsuite

- Teidil dathanna: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Grádáin dhromchla agus uigeacht teidil: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, chomh maith leis na grádáin athúsáidte a shainítear go comhchuibheasach `--bg-ctl` (dromchla gloine cnaipí/roghnóirí), `--bg-err` (dearg rabhaidh), `--bg-hint` (dath téama éadrom), `--bg-lift`/`--bg-lift-hot` (dromchla éadrom ardaithe agus stádas fíor), `--bg-code` (cúlra cód); tagraíonn comhpháirteanna go díreach le `var(--bg-*)`, gan grádán leordhóthanach a scríobh a thuilleadh
- Snaidhmeanna leaganaithe agus rithíme: `--w-max` (leathanas uasta an coimeádáin domhanda, `1360px` mar réamhshocrú), `--pad-x` (deisc `24px` / gluth `16px`), `--sp-sec` (spás bán os cionn teidil chaibidle `16px` / gluth `14px`), `--nav-top` (béaloc barr an barra taobh fíoraithe `68px`, ag athrú go huathoibríoch go `16px` i staid chraptha `:root.NavHide`)
- Cuireann `.Lg` cúlra gloine doiléir leath-thronnaithe, imill ghéar agus airde ghormán barr ar fáil.
- Cuireann `.LgPanel` imill, scáth agus teorainneacha méide fhuinneog ar fáil don leathach snámhtha íslithe. Úsáideann `.LgOption` Flex chun ainm an rogha agus an téacs cúnta a chomhthreorú i gcolúin ar leith.
- Léireann `.LgEllipsis` téacs aon-líne a théann thar an leithead atá ar fáil mar triailleán. Nuair atá sé i gcomhpháirt neadaithe Flex, cuir `min-width: 0` ar an tsealbhóir atá le crapadh.
