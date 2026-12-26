# Menyu ya chaguo moja yenye mshale inayoshuka

Endesha `webc add DropChoice`. Inafaa kubadilisha hali moja kando ya kichwa kilichowekwa. Chaguo lililochaguliwa hutumia maandishi ya buluu na mshale wa SVG upande wa kushoto; inapofunguliwa tena, umakini huingia kwenye chaguo hilo.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Kuingia kwa simu', ['Kuingia kwa nenosiri', 'Kuingia kwa SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` hupokea vifungu vya chaguo kwa mpangilio; mtindo chaguo-msingi wa kitufe ni `BtnIco`.
- `init(title, label_li, index?)` huweka jina la kusomwa na programu ya kusoma skrini, maandishi ya chaguo, na fahirisi ya chaguo linaloanza kutoka sifuri. Mara ya kwanza, chaguo cha kwanza huchaguliwa chaguo-msingi. Unapobadilisha lugha, kutoa fahirisi kunaweza kuhifadhi chaguo.
- Baada ya kuchaguliwa, menyu hujificha na kifungo husika haitwa. Vitufe vya mwelekeo wa juu na chini hahamisha umakini, huku Esc ikifuta chaguo. `unmount()` huondoa kitufe, paneli na vigeuzi vya kusikiliza.
- Kwa shughuli za mara moja, tumia [DropMenu](https://webc.site/zh/ui/DropMenu); kwa gridi ya ikoni, tumia [DropGrid](https://webc.site/zh/ui/DropGrid).
