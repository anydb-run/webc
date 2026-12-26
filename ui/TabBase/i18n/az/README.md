# Görünüşü fərdiləşdirilə bilən nişan naviqasiyası

[Tab](https://webc.site/zh/ui/Tab) və [TabLine](https://webc.site/zh/ui/TabLine) bu seçilmiş vəziyyət və klaviatura əməliyyatları sistemini paylaşır. Yalnız nişan naviqasiyası lazım olduqda birbaşa istifadə etmək olar.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Gün'], ['week', 'Həftə']],
  'day',
  (value, keyboard) => show(value)
)
```

- Hər bir element ardıcıllıqla dəyər, nişan və isteğe bağlı `render(button, label)`-dən ibarətdir. Render callback-i təmizləmə funksiyası qaytara bilər.
- Sol və sağ ox düymələri ilə dövrəvi keçid edilir, `Home` və `End` isə müvafiq olaraq ilk və son elementləri seçir. Nişan düymələri `.TabBtn` istifadə edir, seçiləndə isə `.A` əlavə olunur.
- `setVal(value, false)` ilə keçid edərkən dördüncü parametr olan `onChange(value, keyboard)` işə salınmır. Beşinci parametr `onSelect(value, index, previous)` xarici görünüşü sinxronlaşdırmaq üçün istifadə olunur; ilkinləşdirmə və səs-küysüz keçidlər zamanı da icra edilir. İlk çağırışda əvvəlki elementin indeksi -1 olur.
- `setLabels(labels)` ilə nişanları mövcud yerdə yeniləyin; silinmə zamanı `unmount()` çağırın.

## Parametrlər və ixraclar

- `TabBase(dom, item_li, active_val, onChange, onSelect)` `{ nav, setVal, setLabels, unmount }` qaytarır. `item_li`-dəki hər bir element `[value, label = '', render?]` formatındadır; `render(button, label)` təmizləmə funksiyası qaytara bilər. `active_val` mövcud deyilsə, ilk element seçilir.
- `onChange(value, keyboard)` istifadəçi keçid edərkən işə salınır; `keyboard` klaviatura ilə keçid edildiyini göstərir. `onSelect(value, index, previous)` ilkinləşdirmə, istifadəçi keçidi və səs-küysüz keçiddən sonra işə salınır; ilkinləşdirmədə əvvəlki elementin indeksi -1 olur.
- `setVal(value, notify = true, keyboard = false)` seçilmiş dəyəri yeniləyir; `notify` yalan olduqda `onChange` çağırılmır. `setLabels(label_li)` nişan mətnlərini indekslər üzrə yeniləyir; göstərilməyən elementlər əvvəlki halında qalır.
