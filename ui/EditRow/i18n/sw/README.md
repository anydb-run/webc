# Hariri kwenye mstari asili na uhifadhi

Upande wa kushoto huonyesha jina la uga na thamani ya sasa; ikiwa thamani ni tupu, jina la uga pekee ndilo linaonyeshwa. Bofya penseli ili kufungua fomu, bonyeza Enter ili kuhifadhi au Esc ili kughairi. Uthibitishaji wa uga unashughulikiwa na [Input](https://webc.site/zh/ui/Input). Ikiwa utoaji umekataliwa au ombi lina hitilafu, onyo hutolewa juu ya kitufe cha hatua, huku rasimu ikihifadhiwa ili uweze kujaribu tena.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Jiji')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Jiji uliomo', 'Tafadhali ingiza jina la jiji')
```

- `EditRow(dom, value, editor, onSaved?, render?)` hupokea mstari wa sasa na mhariri. Kwa chaguo-msingi huonyeshwa kama maandishi; pia unaweza kuonyesha picha ya wasifu na maudhui mengine kwa kutumia `render(dom, value)`, na hurudisha kazi ya usafi iwapo inahitajika.
- `editor(form, value)` hurudisha `[kiingizo cha kwanza, submit, unmount]`. Wakati wa utoaji `submit()` haitumika; mafanikio hurudisha mstari mpya wa kuonyesha, ukakata hurudisha `null`, na hitilafu zinatolewa moja kwa moja. Utoaji wa asinkroni unaungwa mkono, na data iliyoingizwa huhifadhiwa hata baada ya kushindwa.
- `init(title, invalid?, action?)` husasisha jina la uga, onyo la ukakata na onyo la ikoni, huku ikihifadhi maudhui yanayohaririwa. Kitufe cha nje pia kinaweza kuita `start(button)` ili kuanza uhariri.
- Baada ya mafanikio `onSaved(value)` haitumika. Kuita `unmount()` husafisha fomu na maudhui ya kuonyesha; hata hivyo, uhifadhi uliotumwa bado utataarifu upenziwa.

## Kutumia mstari wa kuonyesha na fomu kwa pembenene

- `editLine(dom, onEdit, pos?)` hurudisha mstari wa kuonyesha. Kuita `init(title, value, action)` husasisha maandishi. `leading` upande wa kushoto inaweza kubeba picha ya wasifu, huku `current` ikionyesha thamani ya sasa. Penseli hutumia [Pop](https://webc.site/zh/ui/Pop) kuonyesha onyo la hatua, mweneo wake wa chaguo-msingi ni upande wa kushoto. Bofya penseli kuita `onEdit`, na ukiondoka ukurasa kuita `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` huingiza fomu ndani ya chombo kilichobainishwa na hurudisha `[init, unmount]`. Kuita `init(invalid)` huweka onyo la ukakata. Mhariri unaweza kupokea parameta ya tatu ya kitufe cha uhifadhi, ambacho kinaweza kuwekwa kwenye `disabled` kabla maudhui hayatojiandaa.
- Ikiwa unabadilisha mstari mmoja mfupi wa maandishi pekee, unaweza kutumia [InlineEdit](https://webc.site/zh/ui/InlineEdit) moja kwa moja.
