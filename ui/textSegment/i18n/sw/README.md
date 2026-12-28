# Kusawazisha maandishi kwa maneno na grafemi

Kanuni za kusawazisha hushirikiana kati ya kuunda maandishi na animesheni ya herufi-mw-herufi, zikienga nafasi tupu, alama za msaada, na nafasi katika maandishi ya asili. Maandishi yasiyogawanywa kwa nafasi yanafaa kuonyeshwa kwa maneno; alama za kuongezeka za sauti pamoja na emojis zanafaa kuonyeshwa kwa grafemi.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Fanksheni mbili zote hupokea maandishi ya asili na lebo ya lugha iliyochaguliwa, na kurodhesha matokeo ya kusawazisha yanayoweza kuzungushwa. Kila `segment` ni sehemu ya maandishi ya asili, na `index` ni nafasi ya mwanzo. Tumia `index + segment.length` kupata nafasi ya mwisho, inayoweza kutozwa moja kwa moja kwa `Range` ya nodi ya maandishi. Wakati wa kusawazisha kwa maneno, unaweza pia kusoma `isWordLike` kubaini kama sehemu hiyo ni neno.

Nuru tupu inatoa sehemu sifuri. Lebo ya lugha ikiwa tupu au isiyo sahihi, hutumiwa lugha chaguo-msingi ya mazingira ya utekelezaji. Mazingira ikiwa hakuna `Intl.Segmenter`, inarudisha `undefined`, na kiitaji ndio kitataka tamua utendaji wa kibakuli. Kwa mfano, usawa wa ukubwa wa herufi hugawanywa kwa nukta za kodi, na animesheni ya maneno hugawanywa kwa nafasi tupu, ili kuduia kutengwa kwa maandishi yasiyogawanywa kwa nafasi.

Kila kiwango cha uthili hutumia tu msawazishaji wa lugha mpya zaidi. Kubadilisha lugha halibadili matokeo tayari yamerudishwa. Kipengele hakihifadhi maandishi ya asili, hivyo hakuhitaji usafishaji.
