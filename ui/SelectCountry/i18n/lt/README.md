# Ieškomų šalių ar regionų pasirinkimo laukelis

Išskleiskite sąrašą ir pasirinkite tiesiogiai arba įveskite pavadinimą dabartine kalba, pavadinimą anglų kalba, dviejų simbolių regiono kodą ar telefono kodą, kad filtruotumėte. Naudokite rodykles ir Enter patvirtinti, Esc – atšaukti. Įvesties lauke rodomas lokalizuotas pavadinimas, o grįžtamasis skambučius grąžo stabilų dviejų simbolių regiono kodą.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` pagal nutylėjimą nustato pradinį regioną remdamasis dabartine sąsajos kalba. Keičiant kalbą išsaugomi pasirinktas variantas ir įvedamas paieškos tekstas.
- `input` – natūralus įvesties laukelis. `getVal()` grąžo patvirtintą regiono kodą. `isEditing()` nurodo, kad vyksta paieška.
- `setVal(code, notify = false)` atnaujina pasirinkimą, tačiau pagal nutylėjimą nesukelia grįžtamojo skambučio. `unmount()` išvalo mazgus, stebėtojus ir kalbos prenumeratą.
- Pasirinkimo komponentas naudoja [SelectSearch](https://webc.site/zh/ui/SelectSearch) klaviatūros sąveiką ir virtualiąją slinkties juostą. Jis dalijasi [country](https://webc.site/zh/ui/country) duomenimis su [InputPhone](https://webc.site/zh/ui/InputPhone). Kiekvienas regionas rodomas tik vieną kartą, tačiau regionai, turintys tą patį telefono kodą, gali būti pasirenkami atskirai.
