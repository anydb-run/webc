# Bultiņas vienas izvēles nolaižamā izvēlne

Izpildiet `webc add DropChoice`. Piemērots, lai blakus fiksētam virsrakstam pārslēgtu vienu režīmu. Pašreizējie elementi tiek parādīti ar zilu tekstu un SVG bultiņu kreisajā pusē; atverot izvēlni no jauna, fokuss tiek novietots uz pašreizējo elementu.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Pieteikšanās ar tālruni', ['Pieteikšanās ar paroli', 'Pieteikšanās ar īsziņu'], 0)
```

- `DropChoice(dom, pick_li, cls?)` secīgi pieņem opciju atgriezeniskos izsaukumus; aktivizējošās pogas noklusējuma stils ir `BtnIco`.
- `init(title, label_li, index?)` iestata ekrāna lasītāja nosaukumu, opciju tekstu un izvēlētā elementa indeksu, sākot no nullles. Pirmajā reizē noklusējuma kārtā tiek izvēlēts pirmais elements. Mainot valodu, indeksa izlaišana ļauj saglabāt izvēli.
- Pēc izvēles izvēlne tiek samazināta un tiek izsaukts attiecīgais atgriezeniskais izsaukums. Bultiņas uz augšu un uz lelu pārvieto fokusu, bet Esc atceļ izvēli. `unmount()` noņem pogu, paneli un klausītājus.
- Vienreizējām darbībām izmantojiet [DropMenu](https://webc.site/zh/ui/DropMenu), bet ikonu režģim — [DropGrid](https://webc.site/zh/ui/DropGrid).
