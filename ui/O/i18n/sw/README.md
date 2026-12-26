# Kichwa kidogo cha sehemu ya pete ya buluu

Kichwa cha sura nyepesi chenye alama ya pete ya buluu tupu ya `#0071e3`, kinachounga mkono kuweka vichanja vya ziada vya vidhibiti upande wa kulia.

## Nukta muhimu za integrasi

`O(dom, title)` tu inatosha kutengeneza kichwa cha sehemu. Unapohitaji kuweka kitufe cha vitendo upande wa kulia, toa `rightRender(extra)` na weke fungsi ya kutenga tukio kama thamani inayorudishwa ili kijenzi cha kichwa kuitaa. `setTitle(text)` inaposasisha kichwa, huhifadhi maudhui ya upande wa kulia.

## Mfano wa matumizi

```js
const [setTitle, unmount] = O(section_el, 'Nyaraka za kijenzi')
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi mwenyeji ya kuweka
- `title`: maandishi ya kichwa
- `rightRender(extra)`: funksihi ya hiari ya kuonyesha kichanja cha upande wa kulia, inayoweza kurudisha funksihi ya usafishaji
- Inarudisha `[setTitle, unmount]`: funksihi ya kusasisha kichwa na funksihi ya usafishaji ya kuondoa
