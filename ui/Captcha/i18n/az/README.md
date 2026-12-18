# Çoxmərhələli binar nöqtə seçimi doğrulaması

`@i18n.site/icode` ikili kodlaşdırma protokoluna əsaslanan klik tipi doğrulama komponenti; daxili olaraq `POST /captcha` meydança əldəetmə, yerində uğursuzluq zamanı yeniləmə, çoxdilli real vaxt keçidi və FIFO ardıcıl pop-up növbəsi; `hix` çərçivəsinin server tərəfli doğrulama vasitəçisi və `reqCap` aktiv doğrulaması ilə uyğunlaşdırılıb.

- Qoşulma: `Captcha(dom, onSubmit, opt_li?)` ayırma funksiyasını qaytarır. `CAP_PATH` (varsayılan `/captcha`) ünvanına `POST` sorğusu göndərərək `Challenge` çərçivəsi əldə edilir; klik tamamlanandan sonra `(Seed, Vec<(u16, u16)>)` kodu ilə `onSubmit(frame, signal)` çağırılır: `Uint8Array` qaytarıldıqda meydança yerində yenilənir, `false` qaytarıldıqda meydança təkrar əldə edilir, `true` və ya `undefined` qaytarıldıqda tamamlanma vəziyyətinə keçilir və `CAP_DONE` tetiklənir.
- Pop-up: `captchaOpen(onSubmit, opt_li?)` doğrulama komponentini şüşəvari pop-up pəncərəsində işlədir və `onSubmit`-i birbaşa ötürür; tamamlanmada `true`, pəncərənin bağlanması və ya xarici `CAP_SIGNAL` tərəfindən dayandırılma zamanı `undefined` qaytarır.
- İnteqrasiya: `captchaSolver(opt_li?)` FIFO ardıcıl pop-up emalçısı olan `[handler, abort]` cütünü qaytarır; `captchaSolve` standart nümunədir və birbaşa `netConf([[NET_ON_CAPTCHA, captchaSolve]])`-a ötürülə bilər. Bir neçə doğrulama sorğusu eyni anda tetiklənəndə onlar "ilk gələn, ilk xidmət" prinsipinə uyğun olaraq bir-bir pop-up şəklində açılır; növbədə gözləyən çağırış `AbortSignal` tərəfindən dayandırıldıqda cari pop-up-ə təsir göstərmədən dərhal çıxılır, cari fəal çağırışın dayandırılması və ya pəncərənin bağlanması növbədəki növbəti elementə keçidə səbəb olur.
- Kodlaşdırma və dekodlaşdırma: `js/codec.js` `@i18n.site/icode`-dan `challengeDecode` və `clickEncode` funksiyalarını istifadə edir; koordinatlar birbaşa ədəd massivləri şəklində ötürülür.

## Seçim sabitləri (`[[açar, dəyər], ...]`)

- `CAP_PATH`: Meydança çərçivəsinin əldə edildiyi `POST` yolu və ya ünvanı; varsayılan `/captcha`.
- `CAP_CHALLENGE`: İsteğe bağlı əvvəlcədən yüklənən ikili meydança çərçivəsi `Uint8Array`; parçalanma uğursuz olduqda avtomatik olaraq `CAP_PATH`-a geri qayıdır.
- `CAP_DOM`: İsteğe bağlı pop-up pəncərəsinin qoşulacağı konteyner düyünü.
- `CAP_SIGNAL`: İsteğe bağlı `AbortSignal`; dayandırma zamanı pop-up pəncərəsini bağlayır və hələ icra olunan sorğunu ləğv edir.
- `CAP_DONE`: İsteğe bağlı tamamlanma geri çağırma funksiyası; uğurlu vəziyyət göstəriləndən sonra tetiklənir.
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()` funksiyasının qaytardığı demet indekslərinin sabitləri.
