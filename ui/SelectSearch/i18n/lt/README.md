# Vieno pasirinkimo išskleidžiamasis sąrašas, kuriame galima ieškoti pagal pavadinimą, trumpąjį kodą ir aliasus

Įveskite raktažodį, kad filtruotumėte parinktis. Pasirinkimą patvirtinkite rodyklių klavišais ir Enter arba spustelėkite pele ar jutikliniu ekranu. Paspaudus Esc redagavimas atšaukiamas ir atkuriamas ankstesnis pasirinkimas. Išėjus iš įvesties lauko, visiškai sutampantis turinys patvirtinamas automatiškai. Iššokantis langas pozicionuojamas naudojant [dropPanel](https://webc.site/zh/ui/dropPanel), o ilgam sąrašui naudojama virtualioji [Scroll](https://webc.site/zh/ui/Scroll) slenkstis. Filtravus sąrašo aukštis koreguojamas pagal turinį.

```js
const city = SelectSearch(form)
city.init('Miestas', [['tokyo', 'Tokijas'], ['paris', 'Paryžius']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Oro uostas', [
  ['pudong', 'Šanchajaus Pudongas', 'PVG', ['Shanghai', 'Pudongas']],
  ['haneda', 'Tokijo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` prijungiamas prie `dom`. Kai vartotojas patvirtina naują parinktį, iškviečiamas `onChange(value)`. Iššokantis langas pagal numatytuosius nustatymus yra to paties pločio kaip įvesties laukas; kaip lygiavimo elementą taip pat galima nurodyti kombinacijos formos eilutę.
- `init(label, item_li, value?)` vietoje atnaujina žymą ir parinktis. Kiekviena parinktis pateikiama formatu `[unikali_reikšmė, pavadinimas, trumpasis_kodas?, aliasų_sąrašas?]`. Visi laukai turi būti eilutės, o aliasų sąrašas – eilučių masyvas. Pavadinimai gali būti atitinkami iš dalies, o trumpieji kodai ir aliasai – pagal prefiksą. Nurodžius trumpąjį kodą, pasirinkus parinktį rodomas trumpasis kodas, o pavadinimas – virš jo.
- Nenurodžius `value` išsaugomas dabartinis pasirinkimas; kai parinktys negalioja, pasirenkama pirmoji. Tuščias sąrašas išjungia įvesties lauką. Atnaujinant sąrašą išsaugomas vartotojo įvestas raktažodis.
- `input` yra standartinis įvesties laukas. `getVal()` grąžina patvirtintą reikšmę, o tuščiam sąrašui – tuščią eilutę. `isEditing()` nurodo, ar šiuo metu yra nepatvirtintų įvesties duomenų.
- `setVal(value, notify = false)` nustato parinktį; pagal numatytuosius nustatymus grąžinamojo priedo kvietimas neiškviečiamas. Neegzistuojančios reikšmės ignoruojamos.
- `unmount()` uždaro iššokantį langą ir išvalo mazgus, klausytojus bei kalbos prenumeratas.
