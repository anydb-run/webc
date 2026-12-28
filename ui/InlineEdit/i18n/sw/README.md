# Kuhariri maandishi ya mstari mmoja mahali pake

Inafaa kwa maandishi mafupi kama jina la mtumiaji, jina la utani, n.k. Bofya penseli au bofya mara mbili thamani ya sasa; beseni la uingizaji litachukua nafasi ya mstari unaonyeshwa na kuchagua maandishi ya awali. Bofya Enter au alama ya chungi ili kuhifadhi, au bofya Esc au alama ya X ili kughairi. Ikiwa unahamisha utajirihizi, rasimu itabaki.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Jina la mtumiaji', 'Jina hili la mtumiaji tayari linatumika')
```

- `rename(value)` inapokea maandishi yaliyoondolewa nafasi za mwanzo na mwisho. Ikiwa kuhifadhi kumefanikiwa, inarudisha `1`; ikiwa kumekataliwa, inarudisha `0`; hitilafu ya mtandao hutoa hitilafu moja kwa moja. Inaunga mkono matokeo ya asinkroni.
- Maudhui matupu hayawezi kuwasilishwa. Ikiwa maudhui hayajabadilika, hufungwa moja kwa moja. Ikiwa kuhifadhi kumeshindikana, uingizaji hubaki; unaweza kujaribu tena baada ya kurekebisha. `onSaved(value)` ya hiari huitwa tu ikiwa mabadiliko yamefanikiwa kweli.
- Paramita ya mwisho ni `autocomplete` ya beseni halisi la uingizaji, na chaguo-msingi ni `off`.
- `init(title, invalid?)` huasili lebo na ujumbe wa kukataa. Unapobadilisha lugha, unaweza kuita tena; uingizaji wa sasa hubaki bila kubadilika.
- Kitufe cha nje kinaweza kuita `start()` ili kuanza kuhariri. Unapotoka kwenye ukurasa, ita `unmount()`.

Unapowasilisha maeneo mengi ya uingizaji kwa pamoja, unaweza kutumia `editForm` ya [EditRow](https://webc.site/zh/ui/EditRow) kuunganisha fomulario kwenye ukurasa tofauti.
