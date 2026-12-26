# Bàr putanan ìomhaighean freagarrach

Cuir `webc add DropBar` an gnìomh. Tha am bàr putanan a' sealltainn sreath de ìomhaighean cruinn ann an òrdugh. Nuair nach eil àite gu leòr, nochdaidh putan triantan san àite mu dheireadh; briog airson [DropGrid](https://webc.site/zh/ui/DropGrid) a leudachadh. Nuair a leudaicheas an t-eileamaid, tillidh barrachd putanan dhan t-sreath.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Barrachd dòighean-logaidh a-steach', ['Google', 'GitHub', 'Apple'])
```

- Glacaidh `DropBar(dom, item_li, cls?)` an t-eileamaid, liosta de `[gairm-fhilleadh, ainm-clasa nan ìomhaighean]` agus clasa stoidhle roghnach airson a' bhàir putanan. Tha stoidhle nan ìomhaighean, leithid `.Google > .Ico`, a' cur an sàs an dà chuid san t-sreath agus sa phannal.
- Suidhichidh `init(title, label_li, aria_li?)` ainm leughaidh-sgrìn a' phutain leudachaidh, teacsa a' phannail agus, ma thèid a thagradh, teacsa leughaidh-sgrìn airson nam putanan san t-sreath. Ma thèid an treas paramadair a leigeil seachad, thèid teacsa a' phannail ath-chleachdadh.
- `unmount()` a' briseadh ceangal le monaicheadh meud, a' dùnadh a' phop-up agus a' toirt air falbh am putan.
