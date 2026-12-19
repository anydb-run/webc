# Ox işarəli tək seçimli açılan menyü

`webc add DropChoice` əmrini işə salın. Sabit başlıq yanında bir rejimi dəyişdirmək üçün uyğundur. Hazırkı element mavi rəngli mətn və sol tərəfdə SVG oxu ilə göstərilir; yenidən açıldıqda fokus hazırkı elementdə olur.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobil telefonla giriş', ['Parolla giriş', 'SMS ilə giriş'], 0)
```

- `DropChoice(dom, pick_li, cls?)` ardıcıllıqla seçim geriyəçağırma funksiyalarını qəbul edir; düymənin standart üslubu `BtnIco`-dur.
- `init(title, label_li, index?)` ekran oxuyucusu adını, seçim mətnlərini və sıfırdan başlayan seçilmiş indeksini təyin edir. İlk dəfə standart olaraq birinci seçim seçilir. Dil dəyişdirilərkən indeks göstərilməsə, seçim saxlanılır.
- Seçim edildikdə menyü bağlanır və uyğun geriyəçağırma funksiyası işə salınır. Yuxarı-aşağı ox düymələri fokusun yerini dəyişir, Esc isə seçimi ləğv edir. `unmount()` düyməni, paneli və dinamikaları silir.
- Bir dəfəlik əməliyyatlar üçün [DropMenu](https://webc.site/zh/ui/DropMenu), ikonalar qəfəsi üçün isə [DropGrid](https://webc.site/zh/ui/DropGrid) istifadə edin.
