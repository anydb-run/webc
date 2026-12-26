# Kadi na Orodha za Kioo Kisavu

Kadi za viungo/operesheni zenye muonekano wa kioo cha nusu-thabiti pamoja na orodha ya gridi inayozoea; wakati wa kupaza kipanya, mshale mwembamba hujitokeza upande wa kulia na hali iliyochaguliwa inaonyeshwa kwa uwepo.

## Mambo muhimu ya kuunganisha

Ita `Card(dom)` ili kuweka, kisha unapotumia `init(item_li, index?)` kuonyesha viungo vya kawaida, kivinjari ndicho kinahamisha. Baada ya kupitisha `onPick(item, index)`, kubofya kwanza hubadilisha kipengele kilichochaguliwa, kisha kitoa kipengele cha asili na index yake kwenye callback ili programu ifanye navigasi. Tumia `setActive(-1)` kuondoa uainishaji, na unapotoka ukurasa ita `unmount()`.

## Mfano wa Matumizi

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Kipengele cha kunakili kwa mbofyo mmoja', '/Copy']], 0)
```

## Vigezo na Utoaji

- `Card(dom, onPick?)` hurudisha `[init, setActive, unmount]`. Kila kipengele ni `[name, brief, href?]`. Ikiwa `init` haileti index, inahifadhi nafasi iliyochaguliwa ambayo bado ni halali.
- Utoaji ulioitwa `cardOne(dom, name, brief, href, onTap)`: huunganisha kadi moja na kurudisha `unmount()`
- `.Card > .Name` hutumia mpangilio wa flex wa mstari na inaruhusu mstari kugawanyika, ili iwe rahisi kuonyesha lebo za hali kwa kutenganishwa kando ya kichwa
- `.Card.Draft`：toleo la hali ya drafti, linatumia mpaka mwepesi wa mstari wa kukata wa rangi ya amber na rangi ya msingi ya kioo cha joto nyingi, inatumika katika hali ya kufundishiwa kutofautisha vipengele vilisizinduliwa
