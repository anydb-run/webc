# Hesab parametrlərini ehtiyaca uyğun birləşdirin

`init(load)` vasitəsilə parametrlər səhifəsi yaradın və sahələri göstərilmə ardıcıllığına uyğun `push` edin. Hər nüsxə müstəqil konfiqurasiya olunur; əlavə edilməmiş sahələr göstərilmir. Minimum konfiqurasiya üçün yalnız bir sahə kifayətdir.

```js
const settings = init(load).push(nameField(rename))
```

Parametrlər səhifəsi açıldıqda əvvəlcə `Load` göstərilir, məlumatlar hazır olduqda isə ümumi baxış nümayiş etdirilir. Kontaktlar siyahısı açıldıqda yalnız menyu və silmə təsdiqi pəncərəsi yüklənir; yükləmə zamanı `Load` göstərilir. Redaktə səhifəsinə keçildikdə yalnız müvafiq telefon nömrəsi girişi, təsdiq kodu, parol və ya şəkil kəsmə komponentləri yüklənir. Gözləmə müddətində geri qayıtmaq mümkündür; gecikmiş nəticələr cari səhifəni əvəz etməyəcək.

Nümayişdəki «Artıq avatar var» keçidi yükləmə və kəsmə giriş yollarını müqayisə etmək üçündür. Öçürüldükdən sonra yenidən açıldıqda son saxlanılmış avatara qayıdılır. Keçid yalnız nümayişə təsir göstərir; tətbiqə inteqrasiya zamanı göstərilmə vəziyyəti məlumatlardakı avatar ünvanı ilə müəyyənləşdirilir.

## Sahələri birləşdirin

`push(...field_li)` eyni montaj funksiyasını qaytarır və zəncirvari çağırışları dəstəkləyir. Səhifə açılarkən əlavə edilən sahələr üçün mövcud girişlər və təsdiq kodunun geri sayımı saxlanılır.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` — [Auth](https://webc.site/zh/ui/Auth) komponentinin `init` funksiyasıdır. Birbaşa `const unmount = settings(dom, uid, onSaved, onBack)` çağırışı da etmək olar. `onBack` ötürüldükdə ana səhifədə geri düyməsi göstərilir. Saxlama uğurlu olduqda ixracı hesab siyahısının yenilənməsini bildirmək üçün isteğe bağlı `onSaved` çağırılır. Səhifədən çıxarkən `unmount()` çağırılır.

## Redaktə üsulları

- Avatar olmadıqda «Avatar» göstərilir; mətnə və ya qələm işarəsinə klikləməklə birbaşa şəkil seçmək olar. Avatar artıq varsa, şəkilə və ya qələm işarəsinə klikləməklə [ImgCrop](https://webc.site/zh/ui/ImgCrop) səhifəsinə keçid edilir; burada şəkil yenidən kəsilə və ya dəyişdirilə bilər. Avatar yalnız saxlandıqdan sonra yenilənir.
- İstifadəçi adı [InlineEdit](https://webc.site/zh/ui/InlineEdit) vasitəsilə olduğu yerdə redaktə edilir. Enter ilə saxlama, Esc ilə ləğv edilir.
- Parol və əlaqə məlumatları ayrıca səhifədə redaktə edilir. Geri qayıdıldıqda göndərilməmiş məzmun atılır. Parametrlərin ana səhifəsində yalnız əsas e-poçt və əsas telefon nömrəsi göstərilir.

## Məlumatları oxuyun

`load(uid, signal)` `[İstifadəçi adı, e-poçt siyahısı, telefon nömrəsi siyahısı, avatar ünvanı, parol qurulub-qurulmadığı]` dəyərini qaytarır. Hər əlaqə məlumatı `[dəyər, əsas olub-olmadığı]` formatındadır. Hər növ əlaqə məlumatından yalnız biri əsas ola bilər; boş siyahı `[]` ilə, avatar yoxdusa, boş simvol sırası ilə göstərilir. Parol qaytarılmamalıdır.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` — parametrlərin açıldığı sətirə aid istifadəçi ID-sidir və cari hesabdan fərqli ola bilər. Server həmin ID əsasında giriş vəziyyətini və əməliyyat icazələrini yoxlamalıdır. Yükləmə uğursuz olarsa, təkrar cəhd etmək olar; parametrlər səhifəsindən çıxıldıqda yükləmə ləğv edilir və gecikmiş nəticələr nəzərə alınmır.

## Məlumatları saxlayın

Geri çağırış birbaşa nəticə qaytara və ya Promise qaytara bilər. Yükləmə və təsdiq kodunun göndərilməsi istisna olmaqla, uğurlu saxlama zamanı `1`, rədd edildikdə `0` qaytarılır; xahiş zamanı baş verən istisnalar birbaşa atılır. Uğursuzluq halında girişlər saxlanılır. Saxlama zamanı təkrar göndərmə qadağandır. Geri qayıdıldıqda və ya pəncərə bağlandıqda artıq göndərilmiş əməliyyatlar davam edir; uğurlu olduqda ixrac tərəf yenidən bildirmə yolu ilə yenilənir.

- `rename(uid, name)` baş və son boşluqları təmizlənmiş istifadəçi adını saxlayır; bu, hesab siyahısında göstərilən adla uyğundur.
- `upload(uid, file)` kəsilmiş 512 × 512 PNG faylını qəbul edir. Uğurlu olduqda göstərilə bilən avatar ünvanı, uğursuz olduqda isə boş simvol sırası qaytarılır. Avatarın göstərilməsini `avatarField(upload, renderAvatar)` vasitəsilə fərdiləşdirmək olar; `renderAvatar(dom, url)` unmount funksiyasını qaytarır. Avatar ünvanı kanvas tərəfindən oxuna bilməlidir. Göstərilən dəyər resurs identifikatorudursa, oxuna bilən şəkil ünvanını qaytaran üçüncü `source(value, container)` parametrini də ötürmək olar.
- `avatarField(upload, renderAvatar, source, min_size)` funksiyasının dördüncü parametri orijinal şəkil üzərində minimal kəsmə tərəfini müəyyənləşdirə bilər. Standart olaraq 2 qat ölçüdə göstərilməklə 256 piksel saxlanılır. Standart renderdan istifadə edildikdə `avatarField(upload, undefined, undefined, 320)` şəklində yazmaq olar. Şəkil dekodlanmadıqda və ya ölçüsü çatmadıqda saxlama mümkün deyil.
- `changePassword(uid, current, next)` parolu dəyişir. Parol ilk dəfə qurulduqda `current` boş simvol sırası olur. İnterfeys yeni parolu iki dəfə yoxlayır, server isə cari və yeni parolları yoxlayır.

## Bir neçə e-poçt və telefon nömrəsi

Hər iki növ əlaqə məlumatı eyni əməliyyat dəstinə malikdir. Qələm işarəsinə ilk dəfə kliklədikdə birbaşa yeni qeyd əlavə edilir. Mövcud qeydlər olduqda qələm işarəsinə klikləməklə idarəetmə siyahısına keçid edilir; aşağıdakı artı düyməsi ilə daha çox qeyd əlavə etmək olar. Hər bir qeydi redaktə etmək mümkündür. Digər qeydlərin menyusunda onları əsas etmək və ya silmək mümkündür. Əsas qeydi silmək üçün əvvəlcə başqa bir qeydi əsas etmək lazımdır.

- `send(uid, value, signal)` yeni e-poçt və ya telefon nömrəsinə təsdiq kodu göndərir və təkrar göndərmə üçün gözləmə müddətini saniyə ilə qaytarır. Göndərmə uğursuz olarsa, istisna atılır. Redaktə ləğv edildikdə göndərmə dayandırılır. Telefon nömrələri beynəlxalq kodla yazılır, məsələn, `+8613900000000`.
- `save(uid, previous, value, code)` əlaqə məlumatını yoxlayır, əlavə edir və ya əvəz edir. Əlavə zamanı `previous` boş simvol sırası olur və ilk qeyd avtomatik olaraq əsas edilir. Əvəzləmə zamanı əvvəlki əsas statusu saxlanılır.
- `primary(uid, value)` göstərilən dəyəri həmin növ üzrə yeganə əsas qeyd edir. Əvvəlki əsas qeyd adi qeyd kimi saxlanılır.
- `remove(uid, value)` əsas olmayan qeydi silir.

## Genişləndirmə

`settings.push(customField)` fərdi komponent əlavə edir. `customField(dom, uid, profile, onSaved, open)` montaj düyününü, istifadəçi ID-sini, cari məlumatları, yeniləmə geri çağırışını və alt səhifəni açan funksiyanı qəbul edir. Komponent [EditRow](https://webc.site/zh/ui/EditRow) ilə birləşdirilə bilər; saxlama uğurlu olduqda `onSaved?.()` çağırılır və öz dinləyicilərini və resurslarını azad etmək üçün unmount funksiyası qaytarılır.

`open(view)` çağırışı ilə alt səhifəyə keçid edilir. `view(body, setTitle, back)` `body` daxilində məzmunu montaj edir, `setTitle(text)` ilə başlığı yeniləyir və unmount funksiyasını qaytarır. Saxlama uğurlu olduqda və ya ləğv edildikdə `back()` çağırılır. Çoxsəviyyəli səhifələr üçün `open(view, previous)` vasitəsilə əvvəlki səhifənin necə yenidən yaradılacağını müəyyənləşdirmək olar; parametr ötürülmədikdə parametrlərin ana səhifəsinə qayıdılır.
