# Çok turlu ikili tıklama doğrulama kodu

`@i18n.site/icode` ikili kodlama protokolüne dayanan nokta-tıklama doğrulama kodu bileşeni; `POST /captcha` çağrı çekme, yerinde başarısızlık yenileme, çok dilli gerçek zamanlı geçiş ve FIFO seri pencere kuyruğu dahildir; `hix` çerçevesi sunucu tarafı doğrulama kodu ortağı ve `reqCap` proaktif doğrulamaya uyumludur.

- Montaj: `Captcha(dom, onSubmit, opt_li?)` unmount fonksiyonu döndürür. `POST` isteğiyle `CAP_PATH`'tan (varsayılan: `/captcha`) `Challenge` çerçevesi alınır; tıklama tamamlanınca `(Seed, Vec<(u16, u16)>)` kodlanarak `onSubmit(frame, signal)` çağrılır: `Uint8Array` döndürülürse yerinde yenile, `false` döndürülürse yeniden çek, `true` veya `undefined` döndürülürse tamamlanma durumuna geçilir ve `CAP_DONE` tetiklenir.
- Pencere: `captchaOpen(onSubmit, opt_li?)` cam pencerede doğrulama kodunu çalıştırır ve `onSubmit`'ı geçirir; tamamlanınca `true` döndürür, pencere kapatılırsa veya dış `CAP_SIGNAL` ile iptal edilirse `undefined` döndürür.
- Entegrasyon: `captchaSolver(opt_li?)` FIFO seri pencere işleyicisi `[handler, abort]` döndürür; `captchaSolve` varsayılan örnektir, doğrudan `netConf([[NET_ON_CAPTCHA, captchaSolve]])` içine verilebilir. Birden fazla doğrulama kodu isteği eşzamanlı tetiklendiğinde önce gelen önce hizmet gör sırasıyla tek tek pencere açılır; kuyruktaki bekleyen çağrı `AbortSignal` ile iptal edilirse mevcut pencereyi kesmeden derhal çıkar, mevcut etkin çağrıyı iptal etmek veya pencereyi kapatmak bir sonraki bekleyen öğeye geçer.
- Kodlama/Çözümleme: `js/codec.js` `@i18n.site/icode`'den `challengeDecode` ve `clickEncode`'ı yeniden kullanır; koordinatlar doğrudan sayı dizisi olarak iletilir.

## Seçenek sabitleri (`[[anahtar, değer], ...]`)

- `CAP_PATH`: Zorlama çerçevesinin `POST` yolunu veya adresini getirir, varsayılan `/captcha`
- `CAP_CHALLENGE`: İsteğe bağlı, önceden yüklenmiş ikili zorlama çerçevesi `Uint8Array`, ayrıştırma başarısızlığında otomatik olarak `CAP_PATH`'a geri düşer
- `CAP_DOM`: İsteğe bağlı, açılır pencere yerleştirme konteyner düğümü
- `CAP_SIGNAL`: İsteğe bağlı `AbortSignal`, iptal durumunda açılır pencereyi kapatır ve devam eden istekleri sonlandırır
- `CAP_DONE`: İsteğe bağlı tamamlanma geri çağrısı, geçiş durumu gösterimi sona erdikten sonra tetiklenir
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()` tarafından döndürülen demetin indeks sabitleri
