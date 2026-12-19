# Kusoma Markdown katika dirisha linalojitokeza

Endesha `webc add BoxMd` ili kuonyesha makubaliano ya mtumiaji, nyaraka za msaada na kurasa za maelezo. Unapoiita, pitisha anwani ya faili ya Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` inatumia upya [Box](https://webc.site/zh/ui/Box) na [Md](https://webc.site/zh/ui/Md). Kwa chaguo-msingi, huingizwa kwenye nodi ya mizizi ya ukurasa; inapofungwa, inarudisha umakini kwenye kipengele cha awali, na `await BoxMd(url)` hurejesha `false`. Dirisha linalojitokeza linalengwa kwa ajili ya kusoma tu; kulifungua hakurekodi idhini yoyote.

- Kipengele hutumia ombi la `GET` kwenye anwani ya nyaraka; ikiwa seva inafanikiwa, inarudisha moja kwa moja maandishi ya Markdown. Kipengele huingia maudhui kuu kupitia `Response.text()`, na ikiwa kuna hitilafu ya mtandao au jibu si la 2xx, huoonyesha kitufe cha kujaribu tena.
- `$LANG` kwenye anwani hubadilishwa kuwa lugha ya sasa, kwa mfano `/legal/zh/terms.md`. Lugha inapobadilishwa ndani ya dirisha linalojitokeza, nyaraka hapakia upya na ombi la zamani huzuiwa.
- Kichwa cha kiwango cha kwanza katika mstari wa kwanza wa nyaraka huonyeshwa juu ya maudhui. Viungo vya ndani na picha hutumia saraka ya nyaraka kama msingi.
- Dirisha linalojitokeza huchukua hadi 76% ya urefu wa skrini, huku eneo la kupindukia la maudhui likichukua hadi 68%. Nyaraka fupi hujikunja kulingana na maudhui yake, huku nyaraka ndefu zikipindukwa kwa ukanda wa kupindukia wa mtendeke wa [Scroll](https://webc.site/zh/ui/Scroll), unaounga mkono kuvuta, gurudumu na kugusa.
- Dirisha linalojitokeza linapofunguliwa, [Load](https://webc.site/zh/ui/Load) huonyeshwa mara moja, huku nyaraka zikipelekwa na vipengele vya kupakia, kuonyesha na kupindukia vikipakuliwa kadiri inavyohitajika. Ikiwa kupakia kumeshindwa, unaweza kujaribu tena. Kubonyeza `Esc` hufunga tu dirisha linalojitokeza la juu kabisa. Ikiwa unahitaji kulifunga kwa mikono, tumia uaguzi ulioitwa jina `mdDialog(url, dom?)`, unaorudisha `[result, close]`. Ita `close()` ili kufunga dirisha linalojitokeza, na `await result` ili kusubiri hadi linapomalizika.
