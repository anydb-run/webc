# Avtomatik yerləşdirilən ikon menyu

`webc add DropGrid` əmrini işə salın. Dairəvi üçbucaq düymə ikon panelini açır; alət paneli və giriş pop-up üçün uyğundur. Panel konteynerin eninə, görünüş sahəsindəki boşluğa və ən uzun etiketə əsasən sıra və sütun sayını seçir, son sətir isə ortalanır. Hündürlük çatmırsa, paneli sürüşdürmək mümkündür.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Daha çox əməliyyat', ['Kopyala', 'Paylaş'])
```

- `DropGrid(dom, item_li, cls?)` ikonları `dom` elementinin eninə uyğun yerləşdirir. `cls` tetikləyici düymənin stilidir, standart olaraq `BtnC` qəbul edilir.
- Hər bir element `[geri çağırış, ikon sinfi adı]` formatındadır; ikon `.CopyIcon > .Ico` vasitəsilə təyin edilir. `init(title, label_li)` düymənin ekran oxuyucusu adını və seçim mətnini sinxron yeniləyir, artıq açılmış panel yenidən ölçülür.
- İstiqamət düymələri ilə sətrlər arasında və ya sağa-sola keçmək, Enter ilə əməliyyatı yerinə yetirmək, Esc ilə paneli yığışdırıb fokusun düyməyə qaytarılması mümkündür. Komponent [DropMenu](https://webc.site/zh/ui/DropMenu) komponentinin yerləşdirmə və bağlama məntiqindən istifadə edir. Silməzdən əvvəl `unmount()` çağırın.
- Xaricdə bəzi düymələri birbaşa göstərmək lazımdırsa, [DropBar](https://webc.site/zh/ui/DropBar) komponentindən istifadə edin.
