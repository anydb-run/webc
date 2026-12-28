# Cnaipeáil deilbhíní le leagan amach uathoibríoch

Rith `webc add DropGrid`. Leathnaíonn an cnaipe ciorclach triantánach painéal na ndeilbhíní; tá sé oiriúnach do bharra uirlisí agus do phop-up logála isteach. Roghnaíonn an painéal líon na rónna agus na gcolún de réir leithead an choimeádáin, an spáis atá fágtha sa fhuinneog agus an lipéad is faide, agus meánnaítear an ró dheireanach. Má tá an airde neamhleor, is féidir scrollú.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Tuilleadh oibríochtaí', ['Cóipeáil', 'Comhroinn'])
```

- Leagann `DropGrid(dom, item_li, cls?)` na deilbhíní amach de réir leithead `dom`. Is í `cls` stíl an chnaipe spreagthe; is í `BtnC` an réamhshocrú.
- Is é `[gairm cúlra, ainm aicme an deilbhín]` gach eintiteas; socraítear an deilbhín trí `.CopyIcon > .Ico`. Nuair a ghlaoitear `init(title, label_li)`, nuashonraítear ainm léitheora scáileáin an chnaipe agus téacs na roghanna go comhuaineach, agus déantar an painéal atá leathnaithe cheana a thomhas arís.
- Gloaiseann na cnaipí treo idir rónna nó ar chlé agus ar dheis; brúigh Enter chun gníomh a chur i gcrích, agus brúigh Esc chun an painéal a chrapadh agus an fócas a thabhairt ar ais don chnaipe. Athúsáideann an comhpháirt loighic suímh agus dúnta [DropMenu](https://webc.site/zh/ui/DropMenu). Glaoigh `unmount()` sula ndéantar é a bhaint.
- Má theastaíonn uait cuid de na cnaipí a thaispeáint go díreach lasmuigh, bain úsáid as [DropBar](https://webc.site/zh/ui/DropBar).
