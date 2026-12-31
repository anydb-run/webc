# preload - Kuchajia Moduli Mapema

`preload(loader)` inarudisha `[load, peek]`. Kuingiza `load()` kwa mara ya kwanza ndipo kuchajia huanza, na maombi yanayotokea kwa pamoja kwa moduli ileile yanagawana Promise moja. Ikiwa kumeshindwa, kuingiza linalofuata litaanzisha kuchajia upya. `peek()` inarudisha moduli iliyochajiwa kwa upendo, na ikiwa bado haijaimarika, inarudisha `undefined`.

`onIntent(button, load)` inachajia moduli mapema wakati pointer inapovuka, inapogongwa, au kibodi inapopata umakini, na inarudisha utendaji wa kuondoa usikilizaji. Inapendekezwa kuchajia moduli tu mapema, kisha kushikilia data ya biashara baada ya mtumiaji kubonyeza, na kutumia `lazyView` au `lazyDialog` kuonyesha hali ya kusubiri na kujaribu tena.

## Vigezo na Uaguzi

- `loadCached(loader)` inarudisha utendaji wa kupakia. Kwa wito wa kwanza na wito yanayoendelea kwa wakati mmoja, hutumia Promise moja; ikiwa imefanikiwa, inarudisha thamani iliyohifadhiwa mara moja, na ikiwa imekosa, inaweza kujaribiwa tena. Inafaa kwa hali zinazohitaji kuunganisha vipande vilivyopakwa kwa namna ya sawa.
- `loadOnce(loader)` inarudisha utendaji wa kuchajia pekee, na inafaa kwa vitufe na dirisha ambavyo havihitaji kusoma matokeo kwa pamoja. Maombi yanayotokea kwa pamoja yanagawana Promise moja, na ikiwa kumeshindwa, inaweza kujaribiwa tena.
- `preload(loader)`: `loader()` inarudisha Promise au matokeo ya kuingiza moduli yanayoweza kusubiriwa. `load()` inarudisha Promise ya pamoja ya kuchajia; ikiwa kuchajia kumeshindwa, akiba hufutwa ili iwezekane kujaribu tena wakati ujao, na `peek()` inarudisha moduli iliyokamilika.
- `onIntent(el, load)`: husikiliza matukio ya `pointerenter`, `pointerdown` na `focus` ya `el` na kuita `load()`, na inarudisha utendaji wa kuondoa usikilizaji. Wakati tukio linatokea, makosa ya kuchajia hupuuzwa, na kwa kuchajia rasmi, `load()` bado inaweza kuitwa tena na kushughulikia makosa.
