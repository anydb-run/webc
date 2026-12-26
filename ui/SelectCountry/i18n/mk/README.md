# Поле за избор на земја или регион со можност за пребарување

Отворете ја листата за директна селекција, или внесете го името на текусниот јазик, англиското име, двобуквениот регионален код или телефонскиот зонски код за филтрирање. Користете ги стрелките и Enter за потврда, Esc за откажување. Полето за внесување прикажува локализирано име, а повратната функција враќа стабилен двобуквен регионален код.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` стандардно ја изведува почетната област врз основа на тековниот јазик на интерфејсот. При менување на јазикот ги задржува опциите и тековно внесениот збор за пребарување.
- `input` е native polе za vnesuvanje. `getVal()` vrakja potvrden regionalen kod. `isEditing()` indicira deka baraе se vrši.
- `setVal(code, notify = false)` ažurira izborot, po default ne poviкуva callback. `unmount()` čisti node, listeneri i jezički pretplati.
- Selectorot ja reiskoristuva tastaturskata interakcija i virtuelnata traka za skroliranje od [SelectSearch](https://webc.site/zh/ui/SelectSearch). So [InputPhone](https://webc.site/zh/ui/InputPhone) deli [country](https://webc.site/zh/ui/country) podaci. Еden region se prikaжuvaa samo ednaš; različni regioni so ist regionalen kod moжат da se izberat odvojeno.
