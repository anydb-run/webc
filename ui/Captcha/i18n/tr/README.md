# Çok turlu ikili tıklama doğrulama kodu

Sıfır bağımlılıklı ikili çerçeve protokolüne dayalı tıklama doğrulama bileşeni; çoklu dilde gerçek zamanlı geçiş ile yapılandırma oluşturma ve doğrulama arayüzü adresi desteği sunar, tıklama doğrulaması tamamen arka uç tarafından gerçekleştirilir.

- Bağlama: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` kaldırma işlevini döndürür
- Açılır pencere: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` cam efektli açılır pencerede doğrulama yapar ve arka uçtan dönen ikili erişim jetonunu `Uint8Array` olarak geri verir
- Protokol kod çözme modülü `js/` dizininde yer alır, konum dizisi döndürür, sıfır dinamik nesne tahsisi

## Parametreler

- `dom`: Bağlanacak kapsayıcı düğüm
- `create_url`: İkili zorluk çerçevesini almak için `GET` arayüzü adresi (zorunlu)
- `verify_url`: İkili tıklama koordinatlarını göndermek için `POST` arayüzü adresi (zorunlu)
- `browser_id`: Tarayıcı bağlama tanımlayıcısı `string | Uint8Array` (zorunlu, varsayılan oluşturulmaz)
- `fetch_bin`: İkili istek oluşturucu (zorunlu), imzası `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Doğrulama başarılı geri çağırma işlevi, arka uçtan dönen erişim jetonunu `Uint8Array` olarak alır
