# Kutambua hali ya uingizaji wa kibodi na kukokota upatikanaji

Hutoa utambuzi wa vipengele vya uingizaji vinavyohaririwa na uunganishaji wa vikokoto vya kibodi Enter / Space, kwa vitufe vya kipekee na mifumo ya upesi ya jumla.

## Mambo Muhimu ya Uunganishaji

Unapounganisha ufunguzi wa kibodi kwa vidokezo maalum, tumia `onKeyTap(el, fn)` ili kuunganisha vitufe vya Enter na kitufe cha nafasi; unapotoa vidokezo hivi, tekeleza utendaji wa kuondoa uunganishaji unaorudishwa. Vitufe vya asili tayari vina tabia ya ufunguzi wa kibodi. Unaweza kwanza kutumia `isEditable(event.target)` ili kuondoa sehemu za kuingiza maandishi kwa mifungiko ya upandaji wa ukurasa.

## Mfano wa matumizi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Mifumo ya kutoa nje

- `isEditable(el)`: Hutambua kama nodi ni `INPUT`, `TEXTAREA`, `SELECT` au eneo linalohaririwa
- `onKeyTap(el, fn)`: Huunganisha vikokoto vya `Enter` na `Space` kwenye nodi zisizo vitufe vya asili na hurudisha msingizio wa kutenga uunganishaji

## Orodha, Gridi na Tabu

- `verticalStep(event)` hurudisha `-1` unapobonyeza kitufe cha juu na `1` unapobonyeza kitufe cha chini.
- `horizontalStep(event, root?)` hudhibiti vitufe vya kushoto na kulia kulingana na mwelekeo wa kusoma. Kwa kawaida hutumia mwelekeo wa hati; unapopitisha chombo, hutathmini mwelekeo halisi wa mpangilio wa chombo hicho.
- Utendaji wawili huo huzuia tu tabia ya kawaida ya vitufe vya mwelekeo unaohusika. Vitufe vingine, vitufe vinavyobonyezwa wakati wa uandishi wa maandishi kwa mbinuu ya kuingiza maandishi, na matukio ambayo tayari yameendelezwa hurudisha `0`.
- `cycleIndex(index, delta, size)` huzunguka kati ya ncha mbili za orodha kwa hatua ya `1` au `-1`. Ikiwa hakuna kilichochaguliwa, huanza na kipengele cha kwanza au cha mwisho; kwa orodha tupu, hurudisha `-1`.
