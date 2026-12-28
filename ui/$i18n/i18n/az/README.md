# Lazım olduqda lüğəti yükləyin və dili dəyişərkən komponenti olduğu yerdə yeniləyin

Komponentlər mətnlərə `$i18n` vasitəsilə abunə olur. Bir neçə komponent cari dili paylaşır, eyni mənşəli səhifələr isə `BroadcastChannel` vasitəsilə sinxronlaşdırılır. Dil seçimi düyməsinə ehtiyac olduqda onu [I18n](../../../I18n/i18n/zh/README.md) ilə birlikdə istifadə edin.

## Dili dəyişin

WebC saytları və müstəqil önizləmələr avtomatik olaraq ilkinləşdirilir. Tətbiqi özünüz qurarkən komponentləri yerləşdirməzdən əvvəl dil siyahısını və mənbə dilini təyin edin. Üçüncü parametr göstərilmədikdə `init` ilkin dili avtomatik müəyyən edir.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Tətbiq bağlanarkən əvvəlcə `un()` çağıraraq öz abunənizi ləğv edin, sonra isə `unLang()` çağıraraq səhifələr arası kanalı bağlayın, önbəxləməni təmizləyin və lüğət bağlanmasını dayandırın. Yenidən ilkinləşdirmə aparıldıqdan sonra köhnə təmizləmə funksiyası yeni nüsxəni bağlamaz.
- `init(lang_li, source, initial?)`: mövcud dillər siyahısını və mənbə dilini təyin edir; `initial` göstərilmədikdə ilkin dil avtomatik müəyyən edilir və təmizləmə funksiyasını qaytarır. Parametrsiz çağırıldıqda dinləməni dayandırır, kanalı bağlayır və önbəxləməni təmizləyir.
- `LANG` və `LANG_LI` müvafiq olaraq cari dili və mövcud dillər siyahısını ifadə edir.
- `langDetect(lang_li, source, candidate?)` müəyyən edilmiş dili, yerli yaddaşı və brauzer seçimlərini ardıcıl yoxlayır, sonda isə mənbə dilinə və ya siyahının ilk elementinə keçir.
- `onLang(fn)` mövcud dil artıq varsa, dərhal bir dəfə çağırılır. Abunədən çıxarkən qaytarılan `un()` funksiyasını çağırın.
- `setLang(code)` cari dili yeniləyir və abunəçilərə xəbər verir. Eyni dilin təkrar təyin edilməsi yeniləməyə səbəb olmur.

## Komponent mətnləri

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` WebC kompilyatoru tərəfindən emal edilməlidir. Geri çağırma parametrinə komponentin mənbə dilindəki `_.nt` açarı uyğun gəlir. Abunədən çıxarkən `un()` funksiyasını çağırın. İşləmə zamanı dil dəyişməzdən əvvəl göndərilmiş və ya abunə ləğv edildikdən sonra qaytarılmış köhnə sorğular nəzərə alınmır. Cari sorğu uğursuz olduqda artıq göstərilmiş mətn saxlanılır, xəta konsola çıxarılır və uğursuz önbəxləmə təmizlənir. Həmin dil növbəti dəfə yüklənərkən sorğu yenidən göndərilə bilər. Birbaşa quraşdırılan və ya CDN-dən idxal edilən komponentlər artıq kompilyasiya olunmuşdur.

## Yükləmə üsulları

- Bütün sayt üçün `setPacks(prefix, hash_li)` funksiyasından istifadə edin; `hash_li` siyahısı dillər siyahısının ardıcıllığına uyğun gəlir. `setProdLoad(load)` fərdi yükləyicini qeydiyyata alır; `load(code)` bir Promise qaytarır və bu Promise komponent nömrələrinə görə sıralanmış ikiölçülü massivə çözülür. Hər komponentin maddələri kompilyasiya ardıcıllığı ilə sıralanır. Yükləyicinin təkrar qeydiyyata alınması bütün saytın dil paketləri önbəxləməsini təmizləyir.
- `langWait(code)` bütün saytın dil paketini əvvəlcədən yükləyir. Dil uyğunlaşdırma nəticəsinə əsasən önbəxləməni oxuyur və yükləmə uğursuz olduqda xəta atır. İnkişaf rejimində `$i18n/dev.js` faylından `devWait(comp_key, code)` funksiyasını idxal edərək tək bir komponentin lüğətini əvvəlcədən yükləyə bilərsiniz.
- `i18nReg(comp_id, apply)` bütün saytın lüğətinə abunə olur; `i18nComp(meta_url, source, lang_li, base_rel, apply)` müstəqil komponentin lüğətinə abunə olur; `i18nDemo(source, lang_li, prefix, hash_li, apply)` isə onlayn nümayişin lüğətinə abunə olur. Hər üçü təmizləmə funksiyası qaytarır; `apply` komponentə uyğun maddələr massivini və ya obyektini qəbul edir.
- `@webc.site/ui/$i18n/dev.js` ayrıca `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` və `devWatch(path, refresh = i18nDevDrop)` funksiyalarını da ixrac edir. `devWatch` dayandırma funksiyası qaytarır və səhifə gizlədildikdə hadisə axınını avtomatik bağlayır. Komponentlərin mənbə kodu vahid şəkildə `$i18n` istifadə edir; inkişaf kompilyatoru avtomatik olaraq inkişaf girişini seçir, yüklənmiş və CDN versiyaları isə isti yeniləmə məntiqini ehtiva etmir.
