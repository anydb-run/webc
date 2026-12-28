# Aşağı açılan əməliyyat menyusu

Əməliyyatları üçbucaqlı düymə ilə genişləndirin. Menü brauzerin ən yuxarı səviyyəsində göstərilir; pop-up pəncərə və ya sürüşdürülən siyahıda yerləşdirilə bilər. Menyunun xaricinə klikləndikdə və ya siyahı sürüşdürüldükdə avtomatik yığılır.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Daha çox əməliyyat', ['Adını dəyiş', 'Kopiyasını yarat'])
```

- `DropMenu` mətn əməliyyatları üçün uyğundur. Tək elementin ikonu və mətni ortalanır. Çoxelementli menyunun eni ən uzun sətirə görə müəyyənləşdirilir, mətn isə sola hizalanır.
- Hər menyu elementi `[callback, ikon_stil_sinfı?]` şəklindədir. Sinf adı ötürüldükdə ikon `.sinif > .Ico` vasitəsilə təyin oluna bilər.
- Üçüncü parametr tetikləyici düymənin stil sinfidir. `DropMenu` standart olaraq `BtnIco` istifadə edir.
- `$i18n` callback funksiyasında `init(menyu_adı, menyu_mətndləri_siyahısı)` çağırmaqla dili dəyişmək olar. Düymə və menyu eyni əlçatanlıq adını paylaşır; imleç üzərinə gətirildikdə qabarcıq göstərilmir.
- Yuxarı-aşağı ox düymələri ilə menyunu açın və ya fokusun yerini dəyişin, Enter ilə əməliyyatı icra edin, Esc ilə menyunu yığıb tetikləyici düyməyə qayıdın.
- Komponenti və dinamikləri silmək üçün `unmount()` çağırın.

## Inteqrasiya qaydaları

Əvvəlcə hər element üçün klik callback funksiyasını təmin edin, sonra `init(trigger, label_li)` vasitəsilə düymənin və menyu elementlərinin adlarını eyni ardıcıllıqla təyin edin. Yalnız dili dəyişərkən etiketləri yenidən təyin etmək kifayətdir. Komponenti sökdükdən `unmount()` çağırın.

## Parametrlər və ixraclar

- Standart ixrac `DropMenu(dom, item_li, cls = 'BtnIco')` funksiyasıdır və `[init, unmount]` qaytarır. Hər element `[pick, iconClass?]` şəklindədir, `cls` isə tetikləyici düymənin stil sinfidir.
- Adlandırılmış ixrac `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` funksiyasıdır və `[init, buttons, unmount]` qaytarır. `panel_cls` panelə əlavə siniflər əlavə edir, `fit(menu, width, height)` qalmaq pəncərəsinin tərtibatını tənzimləyir, `nextRow(buttons, index, delta)` isə çoxsətirli qəfəsdə ox düymələri ilə keçidi idarə edir.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` yaradılmış menyü maddəsi düyününü qəbul edir və `[init, unmount]` qaytarır. Seçimdən sonra əvvəlcə menyü yığılır, sonra `onPick(index)` çağırılır və keçidin orijinal təbii yönləndirməsi saxlanılır. Xarici keçid menyusundan birbaşa [LinkMenu](https://webc.site/zh/ui/LinkMenu) istifadə edilə bilər.

İkon paneli üçün [DropGrid](https://webc.site/zh/ui/DropGrid), düymələri avtomatik yığmaq üçün [DropBar](https://webc.site/zh/ui/DropBar), cari elementi işarələmək üçün isə [DropChoice](https://webc.site/zh/ui/DropChoice) istifadə olunur.
