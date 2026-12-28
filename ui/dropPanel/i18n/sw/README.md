# Kuunyata paneli inayoelea karibu na kitufe cha kuanzisha na kusimamia muda wa kulifunga

Inatumika tena na Select, SelectSearch, DropMenu na InputDate. Pamoja na mtindo wa LgPanel wa Lg, huendeleza mipaka, pembe zilizopindukia, mandhari na vivuli. Paneli inayoelea hutumia tabaka la juu kabisa la kivinjari ili kuepuka kukatwa na chombo cha kuteleza. Mteja ndiye anayehusika na maudhui, jukumu, tukio la kuanzisha na mkazo baada ya kufunguliwa.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` inajumuisha kitufe cha kuanzisha `trigger` na paneli inayoelea `menu`. Parameter ya nne inaweza kutaja kipengele cha kutumia kama refa ya uwekaji; chaguo-msingi ni kitufe.
- Parameter ya tano `fit(menu, width, height)` inaweza kurekebisha ukubwa wa gridi kulingana na upana wa safu ya nje na urefu unaopatikana, huku ikipendelea kuonyesha juu.
- `isOpen()` huchunguza hali. `aria-expanded` ya kipengele cha kuanzisha huonyesha hali ya kupanuliwa, na mtindo wa paneli inayoelea unaweza kuchaguliwa kwa `:popover-open`. `position()` hurekebisha uwekaji baada ya maudhui kubadilika.
- `close()` hufunga paneli, huku `dismiss()` ikirudisha mkazo kwenye kitufe. Kubonyeza Esc ni sawa na `dismiss()`. Paneli hufungwa unapobonyeza nje, mkazo unapohama, unapoteleza safu ya nje au unapobadilisha ukubwa wa dirisha.
- `unmount()` hufunga paneli na kufuta usikilizaji; kiungo hiondolewa na mteja.
