# Kisanduku cha kushuka cha uchaguzi mmoja kinachoruhusu utafutaji kwa jina, msimbo mfupi, na jina mbadala

Weka neno la utafutaji ili kuchuja chaguo, tumia vitufe vya mwelekeo na Enter kuthibitisha, au bofya kwa kipanya au skrini ya kugusa. Esc hughairi uhariri na kurejesha chaguo la awali. Unapoondoka kwenye kisanduku cha kuingiza, maudhui yanayolingana kikamilifu huthibitishwa kiotomatiki. Kipengele cha kuelea hutumia [dropPanel](https://webc.site/zh/ui/dropPanel) kwa uwekaji nafasi, na orodha ndefu hutumia tena upau wa kusogeza pepe wa [Scroll](https://webc.site/zh/ui/Scroll); baada ya kuchuja, urefu hurekebishwa kulingana na maudhui.

```js
const city = SelectSearch(form)
city.init('Jiji', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('uwanja wa ndege', [
  ['pudong', 'Pudong ya Shanghai', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Haneda ya Tokyo', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` huwekwa ndani ya `dom`. `onChange(value)` huitwa mtumiaji anapothibitisha chaguo jipya. Kwa chaguo-msingi safu inayoelea ina upana sawa na kisanduku cha kuingiza, na safu ya fomu iliyojumuishwa inaweza pia kupitishwa kama kipengele cha kupatanisha.
- `init(label, item_li, value?)` husasisha lebo na chaguo mahali pake. Kila kipengele ni `[thamani ya kipekee, jina, msimbo mfupi?, orodha ya lakabu?]`, sehemu zote hutumia mfuatano wa herufi, na orodha ya lakabu ni safu ya mifuatano ya herufi. Majina yanaunga mkono ulinganishaji wa sehemu, na msimbo mfupi pamoja na lakabu zinaunga mkono ulinganishaji wa kiambishi cha mwanzo. Msimbo mfupi ukiwekwa, msimbo mfupi unaonyeshwa baada ya kuchagua, huku jina likielea juu.
- `value` ikiachwa, chaguo la sasa linabaki; ikiwa si sahihi, kipengele cha kwanza huchaguliwa. Orodha tupu huzima kisanduku cha kuingiza. Orodha inaposasishwa, neno kuu linaloandikwa linabaki.
- `input` ni kisanduku cha kuingiza asilia. `getVal()` hurudisha thamani iliyothibitishwa, na hurudisha mfuatano tupu wakati orodha ni tupu. `isEditing()` huashiria kuwa kwa sasa kuna ingizo ambalo halijathibitishwa.
- `setVal(value, notify = false)` huweka chaguo, na kwa chaguo-msingi haiwaki callback. Thamani zisizokuwepo hupuuzwa.
- `unmount()` hufunga safu inayoelea na kusafisha nodi, wasikilizaji, na usajili wa lugha.
