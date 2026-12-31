# Barra chnaipí deilbhíní oibriúil

Rith `webc add DropBar`. Taispeánann an barra chnaipí sraith deilbhíní ciorclacha i n-ord. Nuair nach bhfuil go leor spáis ann, taispeántar cnaip triantáin sa suíomh deireanach; nuair a chliceáiltear é, osclaítear [DropGrid](https://webc.site/zh/ui/DropGrid). Nuair a fhánn an coimeádán, fillfidh cnaipí breise ar ais sa tsraith.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Modhanna logála breise', ['Google', 'GitHub', 'Apple'])
```

- Glacann `DropBar(dom, item_li, cls?)` coimeádán, liosta `[gairm chúl, ainm aicme deilbhín]` agus aicme roghnach stíl an bharra chnaipí. Tá stíl an deilbhín, mar shampla `.Google > .Ico`, i bhfeidhm ar an tsraith agus ar an bpainéal araon.
- Socraíonn `init(title, label_li, aria_li?)` lipéad léitheora scáileáin an chnaip osclóigh, téacs an phainéil agus, roghnach, téacs léitheora scáileáin do chnaipí na sraithe. Má dhéantar an tríú paraiméadar as an áireamh, úsáidtear téacs an phainéil arís.
- Scaoileann `unmount()` an monatóir méide, dúnaíonn an pop-up agus baineann sé na cnaipí.
