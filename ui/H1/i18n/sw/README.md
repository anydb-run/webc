# Kichwa cha Kati Kimwanga chenye Mabadiliko ya Rangi

Muunganisho wa kichwa kikuu na kichwa kidogo vilivyo katikati juu ya ukurasa, unaoleta mwonekano wazi wa uchekeshaji kupitia `background-clip: text` na kivuli cha ndani cha Crisp.

## Pointi muhimu za uunganishaji

Baada ya kuunganisha, ita `init(title, brief?)` ili kuweka kichwa na kichwa cha pili mara moja. Ikiwa sehemu ya pili haijatajwa, kichwa cha pili kitafutwa. Unapobadilisha lugha, uhifadhi nodi ya awali; ukurasa unapofutwa, ita `unmount()`.

## Mfano wa Matumizi

```js
const [init, unmount] = H1(host)
init('WebC', 'Mkusanyiko wa vipengele vya pande nyingi wa rahisi')
```

## Vigezo na Thamani Zinazorudishwa

- `dom`: nodi ya mwenyeji ya kuunganisha
- `title`: maandishi ya kichwa kikuu
- `brief`: maandishi ya kichwa kidogo
- Inarudisha `[init, unmount]`, inayotumika kusasisha maudhui na kuondoa kipengele
