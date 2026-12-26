# VirtualList virtual siyahı

`Scroll` ilə birlikdə görünən sahəyə uyğun olaraq uzun siyahıları render edir, sətrə keçməni və bərabər hündürlüklü qəfəs sətirlərini dəstəkləyir. Nümunədə on min qeyd var.

`VirtualList(view, list, estimate, render, grid = false)` `{ init, reveal, unmount }` qaytarır.

- `view` üçün `scrollView(inner)` ötürülür, `list` isə seçimləri ehtiva edən elementdir və adətən elə `inner`-in özü olur.
- `estimate` hər sətr üçün təxmini hündürlükdür; piksel vahidində hesablanır və qəfəs aralıqlarını əhatə etmir. Çoxsütunlu qəfəs üçün `grid = true` ötürülür.
- `render(start, end)` birbaşa alt elementləri sinxron şəkildə yeniləyir; diapazon başlanğıc nöqtəsini daxil, son nöqtəni isə xaric edir. Tıklama zamanı lokal nömrəyə `start` əlavə edilməlidir.
- `init(count)` məlumat dəyişdikdə mövqeləri sıfırlayır. Ən çox 32 element olduqda hamısı birbaşa render edilir.
- `reveal(index, block)` göstərilən elementə keçir; standart rejimdə yalnız zəruri məsafə qədər sürüşdürür, elementin ortalanması üçün `'center'` ötürmək olar.
- `unmount()` dinləmələri dayandırır və yer tutucu üslubu bərpa edir; siyahının alt elementləri çağırıcı tərəfindən idarə olunur.
