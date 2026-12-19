# Coimeádán taispeántais cód éadrom le cóipeáil amháin

Blocanna cód agus boscaí ordaithe aon-líne le céimchruth gloine éadrom, le cnaipe cóipeála íocóin `Copy` ionsuite.

## Príomhphointí nasctha

Nuair nach gá ach aon phíosa téacs amháin a thaispeáint, úsáid `Code(dom, text)`. Is féidir an comhartha teanga agus an mhód inlíne a fhágáil ar lár. Nuair a athraíonn an t-ordú, glaoigh go díreach ar `setText(next)`; léifidh an cnaipe cóipeáil an t-ábhar nuashonraithe. Nuair a bhaintear an bloc chóid, glaoigh ar `unmount()` chun an t-idirghníomhú cóipeála a ghlanadh freisin.

## Sampla úsáide

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paraiméadair agus luachanna ar ais

- `dom`: an nóid óstach ar a nascfar
- `text`：Túsleagán cód, a nuashonraítear in-situ níos déanaí trí `setText(text)`
- `lang`: aithintéip teanga roghnach
- `inline`: an gcuirtear mód dlúth aon-líne i bhfeidhm; `false` mar réamhshocrú
- Tugtar ar ais `[setText, unmount]`: feidhm nuashonraithe ábhair agus feidhm glantacháin dí-nascadh
- Má tá nód cód ann cheana, úsáid an easpórtáil ainmnithe `codeCopy(root, code)` chun cnaipe cóipeála a chur leis an gcomhchoigeart. Is féidir le an fheidhm ghlanadh a fhilltear an cnaipe a bhaint agus an bunchód bunaidh a choinneáil.
