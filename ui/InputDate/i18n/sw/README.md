# Tarehe, mwezi na mwaka zinaweza kuingizwa kwa mkono au kuchaguliwa kutoka kalenda

Chagua usahihi unaoendana na mahitaji. Tarehe ya kuondoka hutumia `InputDate`, mwezi wa bili hutumia `InputMonth`, mwaka wa kuhitimu hutumia `InputYear`. Mwezi na mwaka havitajazwa kwa siku au miezi isiyopo.

```js
const departure = InputDate(form)
departure.init('Tarehe ya kuondoka')
```

## Uingizaji na uchaguzi

- Ingiza `20280229`, `2028/2/29` au `2028-2-29`; baada ya kubonyeza Enter au kuondoka kwenye kisanduku cha uingizaji, itaonyeshwa kama `2028-02-29`. Tarehe isiyo halali hupataa na maandishi ya awali na maelezo; bonyeza Esc kurudisha thamani ya mwisho iliyokuwa halali.
- Bonyeza kalenda ya upande wa kulia au bonyeza ↓ ndani ya kisanduku cha uingizaji ili kufungua. Bonyeza mwaka au mwezi wa juu ili kuruka na kuchagua; vitufe vya kushoto na kulia hubadilisha ukurasa. Kila wiki huanza Jumatatu.
- Ndani ya chembe ya tarehe, tumia vitufe vya mwelekeo kusogea; Page Up na Page Down hubadilisha ukurasa; Enter au nafasi huamua uchaguzi. Bonyeza Esc kufunga; wakati wa kutazama, thamani iliyochaguliwa haitoziwi.
- Chini unaweza kufuta, au kubonyeza tarehe ya kifaa ili kuchagua leo, mwezi huu au mwaka huu.

## Usahihi na thamani zinazorudishwa

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mwezi wa bili')
bill.setVal('2026-06')
graduation.init('Mwaka wa kuhitimu')
graduation.setVal('2024')
```

- Moduli hiyo hiyo hutoa `InputDate` kama utoaji wa chaguvinuo, na `InputMonth` na `InputYear` kama utoaji uliotajwa jina. Nyanja zote tatu hupokea chombo cha kuunganisha na `onChange(value)` ya hiari.
- Thamani zinatokea kwa mpangilio: `YYYY-MM-DD`, `YYYY-MM`, `YYYY`; mwaka unaopatikana ni kuanzia 0001 hadi 9999. Ikiwa imefutwa, ni `''`. Taarifa hutolewa tu thamani halali iliyotumwa na mtumiaji inapobadilika.
- `init(label)` haisasisha lebo inayoelea. Unapobadilisha lugha, unaweza kuitumia tena; mahali pa uingizaji, uchaguzi na kutazama hubaki.
- `setVal(text, notify = false)` huandika na kupanga umbo. Ikiwa imefanikiwa, hurudisha `true`; ikiwa si halali, hurudisha `false` na kubaki na thamani ya awali. Ukipitisha `true`, taarifa hutolewa thamani inapobadilika.
- `getVal()` hurudisha thamani halali ya mwisho iliyotumwa. `input` ni kisanduku cha uingizaji cha asili na hutumia `name`, `required` na `disabled`. Ili kusoma maandishi ya awali yasiyotumwa, tumia `input.value`.
- `unmount()` hufunga kalenda na kuondoa nodi pamoja na masikilizi.
