---
publish: false
---

# Uçuş doğrulama kodunun ikili interfeysi

WebC kök kataloqunda `bun run captcha` əmrini işə salaraq yerli Bun xidmətini başlatın. Nümayiş və xidmət tərəfi eyni Wasm paketindən istifadə edir.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Sualu əldə etmək üçün `/captcha`-ya POST istəyi göndərilir. Cavab ardıcıllıqla 16 bayt sual nömrəsi, 2 bayt SVG uzunluğu, SVG və 4333 bayt oyun məlumatından ibarətdir. Oyun məlumatı 8 bayt hərəkət toxumu, 5 bayt başlanğıc istiqamət və 4320 bayt növbələşdirilmiş partikül məlumatından təşkil olunur. Hər bir uçan piringda 288 partikül var; hər partikül üç baytla üçölçülü mövqeyi və parlaqlığını ifadə edir. Server biletə qaydə olunan toxum əsasında kruiz, davamlı sən və sıçrayış mexanizmlərini yenidən icra edir; müştəri tərəfinin mövqe və ya teleportasiya hadisəsi göndərməyə ehtiyacı yoxdur.
- Doğrulama `/captcha/verify`-yə sual nömrəsi, 2 bayt əməliyyat sayı, 4 bayt trassa desriptoru, kadr-ba-kadr əməliyyatlar və trassanı göndərir. Sabit 20 addım/saniyə, maksimum 500 addım və 63 trassa nöqtəsi. 22 bayt başlıq əməliyyatlar və trassa ilə birlikdə ümumi paket maksimum 837 bayt təşkil edir. Müştəri sıxılmamış binar istəkdəyi göndərir; `Content-Length` mütləq olmalıdır. Hər əməliyyatın ən yuxarı biti atışı ifadə edir, qalan 7 bit isə slayder mövqeyini göstərir.
- Çoxbayt tam ədədlər kiçik sonlu ardıcıllıqda saxlanılır; mesaj tipi `application/octet-stream`-dir. gzip dəstəklənərsə cavab sıxılır. Doğrulama uğurlu olarsa 204, uğursuz olarsa 422 qaytarılır. Hər ikisinin cavab gövdəsi yoxdur. Yalnız təkrar klikləndikdə müştəri yenidən sual əldə edir. Hər bilet yalnız bir dəfə təsdiqlənir.
- Bun xidməti `maxRequestBodySize`-i 837-də quraşdırır. Doğrulama marşrutu uzunluğu olmayan istəkləri (411), həddən artıq uzun istəkləri (413) və məzmun kodlaması daşıyan istəkləri (415) rədd edir. Wasm yenidən icradan əvvəl addım sayını, müddəti və ümumi uzunluğu yoxlayır.
- Xidmət tərəfi `onTrace` isteğe bağlı geri çağırması vasitəsilə `{ id, commands, trace, passed }` məlumatlarını oxuyur. Nümayişdə bilet proses daxilində saxlanılır və biznes sessiyasına qoşulmayıb.
