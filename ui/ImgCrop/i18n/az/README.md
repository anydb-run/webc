# Orijinal şəkildə kəsmə sahəsini seçin

Yuxarıdakı kiçik təsvirə klikləyin; orijinal şəkli beş fərqli nisbətdə sınaq şəkildə kəsmək olar. Nümunə dəyişəndə seçim çərçivəsi şəklin mərkəzinə qayıdır. Aşağıdakı yükləmə ikonası ilə lokal şəkli seçmək mümkündür.

Orijinal şəkil kəsmə sahəsinin enini orantılı şəkildə doldurur. Şəklin hündürlüyü görünən sahənin hündürlüyünün 40% -dən çox olduqda sürüşdürərək baxmaq olar; mobil cihazlarda seçim çərçivəsinin xaricindən yuxarı-aşağı sürüşdürmək mümkündür. Nümayiş və yükləmə düymələri həmişə kəsmə sahəsinin altında yerləşir.

Seçim çərçivəsini sürüşdürərək yerini dəyişin, istənilən küncünü çəkib və ya iki barmaqla ölçüsünü tənzimləyin. Çərçivənin xaricinə klikləməklə seçim çərçivəsini həmin yerə köçürmək olar. Aşağıda dairəvi avatarın real vaxt nümayişi göstərilir; ixrac zamanı kvadratın dörd küncü saxlanılır.

## Minimum kəsmə ölçüsü

`ImgCrop(dom, url, onReady?, min_size?)` funksiyasının dördüncü parametri kəsmə çərçivəsinin orijinal şəkildəki ən kiçik tərəfinin uzunluğudur; birimi piksel olub müsbət tam ədəd ötürülməlidir. Standart olaraq 128px ölçülü avatarın 2qatlıq ekranda görünüşünə əsasən hesablanır; ən kiçik tərəf 256 piksel təşkil edir. Müxtəlif cihazlarda eyni standart tətbiq olunur; ötürülən dəyər birbaşa qüvvəyə minir.

Məsələn, `ImgCrop(dom, url, undefined, 320)` seçim çərçivəsinin ən azı 320 × 320 piksel olmasını tələb edir. Orijinal şəklin hər hansı bir tərəfi 320 pikseldən azdırsa, interfeys şəkli yenidən seçməyi təklif edir. İxrac olunan 512 × 512 şəklin orijinalını böyütmədən yaradılmasını təmin etmək üçün `512` ötürülməlidir.

## Şəkli saxlamaq

Saxla düyməsi xarici formada yerləşdirilir. İstifadəçi saxla düyməsinə kliklədikdə, çağırıcı tərəf `file()` vasitəsilə kəsmə nəticəsini əldə edir.

Orijinal şəkildə fokuslandıqdan sonra istiqamət düymələri ilə seçim çərçivəsini hərəkət etdirin; Shift düyməsini basılı saxlayaraq piksel-piksel incə tənzimləmək olar. Artıma düyməsi ilə çərçivəni böyütmək, eksiltmə düyməsi ilə isə kiçiltmək mümkündür.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` cari avatarın ünvanı və ya lokal faylın müvəqqəti ünvanı ola bilər. Başqa domenə aid şəkllər üçün şəkil xidməti cari səhifənin CORS vasitəsilə oxumasına icazə verməlidir. Nümayişin sağ tərəfindəki yükləmə ikonasına klikləməklə JPG, PNG və ya WebP formatında şəkli yenidən seçmək olar.
- `onReady(ready)` ixtiyari parametrdir. Yükləmə və ya şəklin dəyişdirilməsi başlayanda `false` ötürülməlidir. Şəklin dekodlanması müddətində [Load](https://webc.site/zh/ui/Load) göstərilir; ölçü tələblərə uyğun olduqda və nümayiş çəkilişi tamamlandıqdan sonra `true` ötürülür.
- `stage` orijinal şəkli və seçim çərçivəsini göstərir, klaviatura fokusunu qəbul edir. `canvas` kəsmə nümayişini göstərir.
- `file()` asinxron şəkildə 512 × 512 ölçülü PNG faylını qaytarır. Şəkil hazır olmadıqda `null` qaytarılır. Komponent yalnız kəsmə əməliyyatını həyata keçirir; yükləməni çağırıcı tərəf idarə edir.
- `unmount()` komponenti silir və daxili şəkli dəyişdirmə zamanı yaranan müvəqqəti ünvanları azad edir. Ötürülən müvəqqəti ünvanları çağırıcı tərəf komponent söküldükdən sonra azad etməlidir.
