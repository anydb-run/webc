# Dövlət və ya bölgə kodu ilə axtarış imkanı olan telefon nömrəsi giriş sahəsi

[SelectSearch](https://webc.site/zh/ui/SelectSearch) komponentindən istifadə edərək bölgə kodu, cari dilə uyğun bölgə adı, ingiliscə ad və ya iki rəqəmli bölgə kodu üzrə seçim edə bilərsiniz. Yuxarı-aşağı ox düymələri ilə seçim edin, Enter ilə təsdiqləyin, Esc ilə ləğv edin. Telefon nömrəsi sahəsinə üstündə + işarəsi olan tam nömrəni də yapışdıra bilərsiniz.

```js
const phone = InputPhone(form)
phone.init('telefon nömrəsi')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('telefon nömrəsi', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` funksiyasının üçüncü parametri bölgəni və bölgə kodunu müəyyən edir. İlkin dəyər kimi yerli nömrə və ya + işarəsi ilə başlayan tam nömrə daxil edilə bilər; tam nömrə ən uzun bölgə kodu üzrə bölünür.
- `init(label, hint?)` funksiyası telefon nömrəsi etiketini və ipucunu olduğu yerdə yeniləyir. Arayüz dili dəyişdirildikdə bölgə adları brauzerin `Intl.DisplayNames` vasitəsilə yenilənir.
- `input` yerli nömrənin daxil edildiyi sahədir. Bölgə kodu dəyişdirildikdə bu giriş sahəsinin `input` hadisəsi də tetiklənir.
- `number()` funksiyası üstündə + işarəsi və bölgə kodu olan nömrə stringini qaytarır; boşluqlar, mötərizələr və tirelər silinir, başlanğıc sıfırlar isə saxlanılır. Bölgə kodu keçərsizdirsə, yerli nömrə boşdursa, nömrədə rəqəmdən başqa simvol varsa və ya ümumi uzunluq 15 rəqəmi keçirsə, boş string qaytarılır. Müxtəlif ölkələrin nömrə qaydaları biznes tərəfindən yoxlanılır.
- `selection()` funksiyası bölgə kodu və bölgə kodundan ibarət seçim identifikatorunu qaytarır; məsələn, `CA+1`. Yenidən bağlanarkən bu dəyər geri ötürüldükdə, eyni bölgə kodundan istifadə edən bölgələri fərqləndirmək mümkündür.
- `preference()` funksiyası seçilmiş bölgə identifikatorunu qaytarır; avtomatik müəyyənləşdirmə zamanı boş string qaytarılır. Yenidən bağlanarkən bu dəyər geri ötürüldükdə avtomatik uyğunlaşdırma davranışı saxlanıla bilər.
- `unmount()` funksiyası açılan siyahını bağlayır, yaddaş əlaqəsini ləğv edir, elementləri, dinləyiciləri və dil abunəliklərini silir.

## Standart bölgə kodu və yerli yaddaş

İlkin nömrə və bölgə göstərilmədikdə əvvəlcə eyni adda qeyd oxunur. Qeyd mövcud deyilsə, [$i18n](https://webc.site/zh/ui/$i18n) vasitəsilə cari dilin `LANG` dəyərindən istifadə edilərək [country](https://webc.site/zh/ui/country) vasitəsilə geniş istifadə olunan bölgə müəyyənləşdirilir. Məsələn, `zh` üçün +86, `zh-TW` üçün +886, `ja` üçün isə +81 seçilir. Bölgə SMS siyahısında yoxdursa, +86 istifadə olunur. Yalnız redaktə edilməmiş boş giriş sahəsi dil dəyişdikdə standart bölgə koduna uyğunlaşır.

Standart olaraq yerli yaddaşdan oxuma və ora yazma aparılmır. `setName('checkout')` çağırıldıqdan sonra giriş sahəsinin `name` dəyəri `checkout` olur və [storeBind](https://webc.site/zh/ui/storeBind) vasitəsilə `webc:phone:checkout` qeydində son daxil edilmiş bölgə, bölgə kodu və yerli nömrə saxlanılır. Eyni adda nüsxələr eyni səhifədə və eyni mənşəli səhifə tabları arasında sinxronlaşdırılır. Alıcı və əlaqə şəxsləri kimi müstəqil sahələr üçün fərqli adlar istifadə edilməlidir.

Nömrə silindikdə bölgə kodu saxlanılır. `setName('')` çağırılması sinxronizasiyanı dayandırır, cari dəyəri və mövcud qeydləri saxlayır. Nömrələr brauzerdə açıq mətn şəklində saxlanılır, buna görə də ümumi istifadə olunan cihazlarda bu xüsusiyyəti ehtiyatla aktivləşdirmək lazımdır.

## Bölgə kodlarının mənbəyi

Bölgə kodları [Alibaba Cloud-un beynəlxalq telefon kodları](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) əsasında toplanmış və [SMS-in göndərildiyi ölkə və bölgələr siyahısı](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) əsasında [Hollandiya Karib bölgəsinin +599 kodu](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) ilə tamamlanmışdır. Siyahı yerli olaraq saxlanılır, lakin faktiki göndərmə imkanları SMS xidmətinin aktivləşdirilmə vəziyyətindən asılıdır.
