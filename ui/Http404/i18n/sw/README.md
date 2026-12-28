# Kipengele cha Ukurasa wa Hitilafu ya 404

Kipengele cha mwingiliano cha ujumbe wa 404 uliowekwa katikati pamoja na roho ndogo ya kioo linalotiririka, kinachojumuisha kufuatilia kwa macho, kutoa miale ya hasira na fumbo la kuzaliwa upya baada ya kupasuliwa kwa kubofya; inaruhusu kubadilisha alama ya malengo na lugha moja kwa moja kwa kutumia `setHref` na `$i18n`.

## Nuansia muhimu za kuunganisha

Kwa tovuti tuli, kutoa anwani ya ukurasa wa mwanzo tu kutosha. Ikiwa programu ya ukurasa mmoja inahitaji kuchukua udhibiti wa uendesho wa kurudi, toa `onHome(href, event)`. Baada ya kubadilisha lugha, weka `setHref(next)`; kazi ya kurudisha itapokea anwani mpya. Anapoondoka kwenye ukurasa wa hitilafu, weka `unmount()`.

## Mfano wa Matumizi

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Vigezo na Thamani Zinazorudishwa

- `dom`: kipande cha kiolesura ambacho kitatumika kama chanzo cha kuunganisha kipengele
- `home_href`: alama ya kiungo cha kurudi kwenye ukurasa mkuu, chaguo-msingi ni `'/'`
- `onHome(href, event)`: funzo la kurejea ambalo linaweza kuchaguliwa kuzuia kubofya kitufe cha kurudi (kwa kawaida hutumiwa kwa kuruka kwa PJAX)
- Thamani inayorudishwa `[setHref, unmount]`: `setHref(next_href)` husasisha kiungo cha kitufe cha kurudi, `unmount()` hatafuta mzunguko wa uhuishaji, tabaka la miale na kiolesura, na kuondoa kipengele kabisa
