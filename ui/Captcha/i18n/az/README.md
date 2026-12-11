# Çoxmərhələli binar nöqtə seçimi doğrulaması

Sıfır asılılıqlı binar çərçivə protokoluna əsaslanan nöqtə seçimi doğrulama komponenti; çoxdilli real vaxt keçidini, konfiqurasiya yaradılmasını və doğrulama interfeys ünvanlarını dəstəkləyir, klik təsdiqi tamamilə arxa plana həvalə olunur.

- Montaj: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` söndürmə funksiyasını qaytarır
- Pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` şüşə pop-up pəncərəsində doğrulama aparır və arxa plandan qaytarılan binar keçid tokenini `Uint8Array` şəklində geri qaytarır
- Protokol kod açma modulu `js/` kataloqunda yerləşir, mövqe massivini qaytarır, dinamik obyekt ayırmır

## Parametrlər

- `dom`: montaj konteyner düyünü
- `create_url`: binar meydan oxuma çərçivəsini əldə etmək üçün `GET` interfeys ünvanı (məcburidir)
- `verify_url`: binar klik koordinatlarını göndərmək üçün `POST` interfeys ünvanı (məcburidir)
- `browser_id`: brauzerə bağlanan identifikator `string | Uint8Array` (məcburidir, standart olaraq yaradılmır)
- `fetch_bin`: binar sorğu alıcısı (məcburidir), imzası `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: doğrulama uğurlu olduqda çağırılan geri zəng, arxa plandan qaytarılan keçid tokenini `Uint8Array` şəklində qəbul edir
