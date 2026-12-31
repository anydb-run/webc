# Ukanda wa pembeni unaobaki juu, unaohariri nafasi na urefu kulingana na navigesheni ya juu

Ongeza `.DocRail` kwenye ukanda wa pembeni, na uwekwe kando ya maandishi ya kuu. Ukurasa unaposogezwa, ukanda wa pembeni hubaki chini ya navigesheni; maudhui yanapozidi urefu, yanaweza kusogezwa peke yake.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Kwa kuzungumzia usafirishaji wa hati, orodha ya maudhui ya makala na mstari wa wakati wa blogu, tumia orodha inayotembea ya [Scroll](https://webc.site/zh/ui/Scroll), ambapo vichwa na safu ya kuchuja hubaki juu. Orodha inapozidi urefu unaopatikana, tembeza au pekeza kidole kwenye eneo la slider ili kuona mstari wa kuteleza. Unapobadilisha makala, kipengele kilichochaguliwa kitatembea hadi kuingia kwenye eneo linaloonekana.
- `--nav-top` hudhibiti nafasi ya kubaki juu; kwa chaguo-msingi huchukua nafasi ya 82px.
- `--rail-gap` hudhibiti nafasi tupu ya chini; kwa chaguo-msingi huchukua nafasi ya 20px. Urefu wa juu zaidi unapata kwa kupunguza umbali hawili kutoka `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) na [Timeline](https://webc.site/zh/ui/Timeline) tayari zina mitindo ya ukanda wa pembeni. Mpangilio wa safu nyingi unaweza kutumika pamoja na [DocGrid](https://webc.site/zh/ui/DocGrid).
