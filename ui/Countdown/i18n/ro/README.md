# Numărătoare inversă circulară

Arca neagră se scurtează în timp, iar în centrul cercului se afișează secundele rămase. Poate fi plasată lângă textul unui buton sau utilizată independent.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` returnează funcția de pornire și funcția de dezinstalare. La pornire se apelează imediat callback-ul, apoi actualizarea se face o dată pe secundă; la final se apelează callback-ul cu `0` și se ascunde cercul.
- `init(seconds, end?)` primește numărul total de secunde și, opțional, un timestamp de limită (în milisecunde). Dacă nu se specifică termenul limită, numărătoarea pornește de acum. Pentru a relua o numărătoare existentă, se transmit numărul total inițial de secunde și termenul limită; arcul păstrează progresul curent.
- Un nou apel al `init` înlocuiește numărătoarea anterioară. `init(0)` termină imediat numărătoarea, iar `unmount()` anulează cronometrul și elimină cercul.
