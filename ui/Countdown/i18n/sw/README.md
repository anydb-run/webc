# Kuzonga kiufu kwa duara

Kengele nyeusi ya duara inapungua kadiri wakati unavyopita, na katikati ya duara inaonyesha sekunde zilizobaki. Inaweza kuwekwa karibu na maandishi ya kitufe, au kutumika kwa upate.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` inarudisha chaguo la kuanzisha na chaguo la kuondoa. Kuanzia, inagonga mara moja; kisha inasasisha kila sekunde; na mwisho, inagonga `0` na kuficha duara.
- `init(seconds, end?)` inapokea sekunde zote na tambari ya muda ya mwisho (milisekunde) ambayo ni chaguo. Ikiwa imeachwa, inasemia wakati tangu sasa. Kurudisha kuzonga kiufu uliopo, ingiza sekunde zote asili na tambari ya muda ya mwisho, kengele ya duara inahifadhi maendeleo ya sasa.
- Kuita tena `init` kinabadili kuzonga kiufu la mara ya mwanzo. `init(0)` inamaliza pap, `unmount()` inafuta taima na kuondoa duara.
