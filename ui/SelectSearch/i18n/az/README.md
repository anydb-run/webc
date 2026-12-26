# Ad, qısaltma və təxəllüs üzrə axtarışı dəstəkləyən təkseçimli açılan siyahı

Açar sözləri daxil edərək seçimləri filtrləyin; istiqamət düymələri və Enter ilə təsdiqləyin, yaxud siçan və ya toxunma ekranı ilə seçin. Esc düyməsi redaktəni ləğv edib əvvəlki seçimi bərpa edir. Giriş sahəsindən çıxıldıqda tam uyğun gələn məzmun avtomatik təsdiqlənir. Üzən panelin yerləşdirilməsi üçün [dropPanel](https://webc.site/zh/ui/dropPanel) istifadə olunur; uzun siyahılarda [Scroll](https://webc.site/zh/ui/Scroll) komponentinin virtual sürüşdürmə zolağından istifadə edilir və filtrdən sonra hündürlük məzmuna uyğun tənzimlənir.

```js
const city = SelectSearch(form)
city.init('Şəhər', [['tokyo', 'Tokio'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Hava limanı', [
  ['pudong', 'Şanxay Pudun', 'PVG', ['Shanghai', 'Pudun']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` `dom` daxilində bağlanır. İstifadəçi yeni seçimi təsdiqlədikdə `onChange(value)` çağırılır. Üzən panel standart olaraq giriş sahəsi ilə eyni enə malikdir; uyğunlaşdırma elementi kimi birləşdirilmiş forma sətri də ötürülə bilər.
- `init(label, item_li, value?)` etiketi və seçimləri olduğu yerdə yeniləyir. Hər bir seçim `[bənzərsiz dəyər, ad, qısaltma?, təxəllüs siyahısı?]` formatındadır; bütün sahələr string olmalı, təxəllüs siyahısı isə string massividir. Adlar qismən, qısaltmalar və təxəllüslər isə prefiks üzrə uyğunlaşdırıla bilər. Qısaltma təyin edildikdə seçimdən sonra qısaltma göstərilir, ad isə yuxarıda üzən formada nümayiş olunur.
- `value` göstərilmədikdə cari seçim saxlanılır; seçim etibarsız olduqda ilk seçim seçilir. Boş siyahı giriş sahəsini deaktiv edir. Siyahı yenilənərkən daxil edilmiş, lakin hələ təsdiqlənməmiş açar sözlər saxlanılır.
- `input` nativ giriş sahəsidir. `getVal()` təsdiqlənmiş dəyəri qaytarır; boş siyahı halında boş string qaytarır. `isEditing()` hazırda təsdiqlənməmiş girişin olub-olmadığını göstərir.
- `setVal(value, notify = false)` seçimi təyin edir; standart olaraq geri çağırma işə salınmır. Mövcud olmayan dəyərlər nəzərə alınmır.
- `unmount()` üzən paneli bağlayır, elementləri, dinamikləri və dil abunəliklərini təmizləyir.
