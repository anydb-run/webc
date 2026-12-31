# Ümumi əmrlər paneli axtarış komponenti

Dairəvi mat şüşəli axtarış düyməsi açılır filtrləmə paneli ilə birlikdə işləyir; `/` və `Cmd+K` klaviatura qısayollarını dəstəkləyir, dil dəyişdirilərkən axtarış məlumat mənbəsini səhifəni yeniləmədən avtomatik yeniləyir, klaviatura ilə yuxarı-aşağı seçim və mobil cihazlarda proqram klaviaturasına uyğunlaşan üslubu təmin edir。

## Birləşdirmənin əsas məqamları

Paneli açmaqla dərhal daxil etməyə başlaya bilərsiniz. Komponent axtarış siyahısı modulu və məlumatları eyni vaxtda yükləyir; gözləmə zamanı `Load` göstərilir, uğursuzluq halında isə təkrar cəhd etmək olar. Nəticə seçildikdə `onPick(item)` tam qeydi alır və navigasiya üsulunu tətbiq müəyyənləşdirir. Paneli yalnız bir dəfə açmaq istəyirsinizsə, `searchOpen` çağırın və onun qaytardığı bağlama funksiyasını saxlayın.

## İstifadə nümunəsi

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Məlumatlar komponentin lüğətindən gəlirsə, ilkinləşdirməni birbaşa lüğət geri çağırışında həyata keçirə bilərsiniz. Dil dəyişdikdə `init` funksiyasını yenidən çağırın; artıq açılmış panel axtarış ifadəsini saxlayaraq nəticələri yeni siyahı ilə yeniləyəcək.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Səhifəni bağlayarkən əvvəlcə xarici abunəni ləğv etmək üçün `un_i18n()` çağırın, sonra isə paneli bağlayıb qısa yolları sərbəst buraxmaq üçün `unmount()` çağırın.

## Parametrlər və ixrac

- `Search(dom, pop_dom, onPick?)` çağırmaqla axtarış düyməsini və qısa yolları quraşdırın; o, `[init, unmount]` cütünü qaytarır. Yükləmə funksiyasını təyin etmək və ya dəyişdirmək üçün `init(sourceGet)` istifadə edin.
- Adlandırılmış ixrac `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: axtarış panelini birbaşa açır və bağlama funksiyasını qaytarır
- `sourceGet(lang, signal)` dil kodunu və isteğe bağlı ləğv siqnalını qəbul edərək qeydlər massivini və ya bu massiva çevrilən Promise-i qaytarır. Hər qeyd `[name, brief, href?]` formatındadır və müvafiq olaraq ad, qısa məlumat və isteğe bağlı keçidi ifadə edir. Nəticə olmadıqda `[]` qaytarılır. Dil dəyişdikdə, məlumat mənbəyi əvəz edildikdə və ya panel bağlandıqda köhnə siqnal dayandırılır və gecikmiş nəticələr yeni siyahını əvəz etmir.
- `onPick(item)` seçilmiş tam qeydi qəbul edir və heç bir dəyər qaytarmalı deyil. Komponent bu funksiyanı çağırdıqdan dərhal sonra paneli bağlayır.
