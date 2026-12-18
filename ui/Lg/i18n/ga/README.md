# Bunmhionsamh gloine leachtach agus comharthaí dearaidh

Soláthraítear teidil athróg CSS `:root` aonfhoirmeacha don amharc agus don leagan amach ar fud an tsuímh, chomh maith leis an rang dromchla gloine leachtach leaththrédhearcach `.Lg`, rud a ligeann don óstach na hathróga a fhorscríobh chun téama agus leithead an leathanaigh a shaincheapadh le haon chliceáil.

## Sampla úsáide

```js
const panel = $div('Lg')
```

## Táscairí agus stíleanna ionsuite

- Teidil dathanna: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Grádáin dhromchla agus uigeacht teidil: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, chomh maith leis na grádáin athúsáidte a shainítear go comhchuibheasach `--bg-ctl` (dromchla gloine cnaipí/roghnóirí), `--bg-err` (dearg rabhaidh), `--bg-hint` (dath téama éadrom), `--bg-lift`/`--bg-lift-hot` (dromchla éadrom ardaithe agus stádas fíor), `--bg-code` (cúlra cód); tagraíonn comhpháirteanna go díreach le `var(--bg-*)`, gan grádán leordhóthanach a scríobh a thuilleadh
- Snaidhmeanna leaganaithe agus rithíme: `--w-max` (leathanas uasta an coimeádáin domhanda, `1360px` mar réamhshocrú), `--pad-x` (deisc `24px` / gluth `16px`), `--sp-sec` (spás bán os cionn teidil chaibidle `16px` / gluth `14px`), `--nav-top` (béaloc barr an barra taobh fíoraithe `68px`, ag athrú go huathoibríoch go `16px` i staid chraptha `:root.NavHide`)
- An rang stíle `.Lg`: cúlra gloine mhaolaithe leaththrédhearcach, imill ghéara agus solas ardaithe ar an mbarr
