# Axtarış olunan ölkə və ya bölgə seçim qutusu

Siyahını açaraq birbaşa seçim edin, yaxud cari dilin adını, ingiliscə adını, iki rəqəmli bölgə kodunu və ya telefon kodunu daxil edərək filtrləyin. Yönəldici düymələri və Enter ilə təsdiqləyin, Esc ilə ləğv edin. Giriş sahəsində lokalizasiya olunmuş ad göstərilir, geri çağırma isə sabit iki rəqəmli bölgə kodunu qaytarır.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` ilkin bölgəni standart olaraq cari interfeys dilinə əsasən müəyyənləşdirir. Dil dəyişdirilərkən seçimlər və daxil edilən axtarış sözləri saxlanılır.
- `input` nativ giriş sahəsidir. `getVal()` təsdiqlənmiş bölgə kodunu qaytarır. `isEditing()` hazırda axtarış aparıldığını göstərir.
- `setVal(code, notify = false)` seçimi yeniləyir, standart olaraq geri çağırma işə salınmır. `unmount()` düyünü, dinamikləri və dil abunəliklərini təmizləyir.
- Seçici [SelectSearch](https://webc.site/zh/ui/SelectSearch) komponentinin klaviatura interaktivliyindən və virtual sürüşdürmə zolağından istifadə edir. [InputPhone](https://webc.site/zh/ui/InputPhone) ilə [country](https://webc.site/zh/ui/country) məlumatlarını paylaşır. Hər bölgə yalnız bir dəfə göstərilir; eyni telefon koduna sahib müxtəlif bölgələri ayrıca seçmək mümkündür.
