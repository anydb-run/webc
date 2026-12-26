# Dviejų krypčių susiejimas su vietine saugykla ir puslapio būsena

Naršyklėje susiekite eilutes pagal rakto pavadinimą. Pakartotinai naudokite [store](https://webc.site/zh/ui/store) localStorage duomenims skaityti ir rašyti, [rx](https://webc.site/zh/ui/rx) sinchronizuoti tos pačio puslapio instancijas bei [dom](https://webc.site/zh/ui/dom) bendrinti storage klausymą tarp skirtukų.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` – perduokite netuščią rakto pavadinimą ir atnaujinimo funkciją. Pirmojo susiejimo metu `apply(value)` iškart iškviečiama. Jei įrašo nėra arba saugykla nepasiekiama, perduodama tuščia eilutė.
- `save(value)` įrašo eilutę ir informuoja kitus tuo pačiu raktu susietus elementus, bet neatnaujina iniciatoriaus. Pasikartojančių reikšmių atveju pranešimas nesiunčiamas. Pakeitus ar išvalius įrašą kitame skirtuke, šis raktas perskaitomas iš naujo.
- Skirtingiems laukams naudokite skirtingus raktų pavadinimus. Net kai saugykla nepasiekiama, vis tiek galima sinchronizuoti šio puslapio jau prijungtas instancijas.
- `unbind()` nutraukia susiejimą ir išjungia šįkart grąžintą rašymo funkciją. Ją galima kviesti pakartotinai.
