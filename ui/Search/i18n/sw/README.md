# Kipengele cha utafutaji cha kibao cha amri cha jumla

Kitufe cha utafutaji cha duaradufu chenye kioo cha kung'aa, kilichosawazishwa na paneli ya kuchuja inayojitokeza, kinachoidhinisha vipindi vya ufunguo vya `/` na `Cmd+K`, kukisasisha chanzo cha data za utafutaji kiotomatiki bila kupakia upya wakati wa kubadilisha lugha, kuchagua kwa upande wa juu na chini kwa kibodi, na mpangilio unaobadilika kulingana na kibodi ya programu kwenye vifaa vya mkononi.

## Nukta muhimu za muunganisho

Fungua paneli na uweze kuandika. Vipengele hapakia kwa wakati mmoja moduli ya orodha ya utafutaji na data; wakati wa kusubiri, `Load` huonyeshwa, na unaweza kujaribu tena ikiwa imeshindwa. Unapochagua matokeo, `onPick(item)` hupokea kilele kamili, na programu ndiyo huamua jinsi ya kuelekeza. Ikiwa unataka kufungua paneli mara moja tu, ita `searchOpen` na uhifadhi kazi ya kufunga inayourudishwa.

## Mfano wa matumizi

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ikiwa data hutoka kwenye kamusi ya vipengele, unaweza kuanzisha moja kwa moja ndani ya kaitali ya kamusi. Lugha inapobadilika, ita `init` upya; paneli iliyofunguliwa itasasisha matokeo kwa orodha mpya huku ikihifadhi neno la utafutaji.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Unapofunga ukurasa, kwanza ita `un_i18n()` ili kutorusha usajili wa nje, kisha ita `unmount()` ili kufunga paneli na kurejesha vitufe vya kina.

## Vigezo na usafirishaji

- Ikitumia `Search(dom, pop_dom, onPick?)` upakie kitufe cha utafuta na vifungo vya haraka; inapatisha `[init, unmount]`. Tumia `init(sourceGet)` uweke au ubadilishe fankusheni ya kupakia.
- Unukuu wa jina `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: unafungua paneli ya utafuta moja kwa moja na kupatisha fankusheni ya kufunga
- `sourceGet(lang, signal)` inapokea kodi ya lugha na ishora ya kutoroka (isipata); inapatisha orodha ya vifungo au Promise inayotafsiriwa kuwa orodha hiyo. Kila kielelezo ni `[name, brief, href?]`: jina, ufafanuo, na kiungo cha uchaguzi. Ikiwa hakuna matokeo, inapatisha `[]`. Kutobadilisha lugha, kubadilisha chanzo cha data, au kufunga paneli kunasitisha ishora ya zamani; matokeo yaliyofika baadae hayatabiri orodha mpya.
- `onPick(item)` inapokea kielelezo kamili kilichochaguliwa; haihitaji thamani ya kurudi. Baada ya kipengele kuita, kinajifunika paneli mara moja.
